import { createContext, useContext, useMemo, useState } from 'react';
import seedReviews from '../data/seedReviews';
import { programs } from '../data/perfumes';
import { randomCode } from '../lib/format';

const ShopContext = createContext(null);

const KEYS = {
  profile: 'tn_profile',
  orders: 'tn_orders',
  bookings: 'tn_bookings',
  reviews: 'tn_reviews',
};

const read = (key, fallback) => {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed === null || parsed === undefined ? fallback : parsed;
  } catch (error) {
    return fallback;
  }
};

const write = (key, value) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    // localStorage может быть недоступен
  }
};

export function ShopProvider({ children }) {
  const [profile, setProfileState] = useState(() => read(KEYS.profile, null));
  const [orders, setOrdersState] = useState(() => read(KEYS.orders, []));
  const [bookings, setBookingsState] = useState(() => read(KEYS.bookings, []));
  const [userReviews, setUserReviewsState] = useState(() => read(KEYS.reviews, []));

  const persist = (key, value, setter) => {
    setter(value);
    write(key, value);
  };

  const login = (nextProfile) => {
    const clean = {
      name: String(nextProfile.name || '').trim(),
      phone: String(nextProfile.phone || '').trim(),
      email: String(nextProfile.email || '').trim(),
      since: nextProfile.since || new Date().toISOString(),
    };
    persist(KEYS.profile, clean, setProfileState);
    return clean;
  };

  const logout = () => {
    setProfileState(null);
    try {
      window.localStorage.removeItem(KEYS.profile);
    } catch (error) {
      // localStorage может быть недоступен
    }
  };

  const saveProfile = (nextProfile) => login(nextProfile);

  const addOrder = (order) => {
    const record = {
      id: order.id || randomCode('TN'),
      perfumeId: order.perfumeId,
      perfumeTitle: order.perfumeTitle,
      volume: order.volume,
      price: Number(order.price) || 0,
      name: order.name,
      phone: order.phone,
      email: order.email || '',
      comment: order.comment || '',
      createdAt: new Date().toISOString(),
    };
    persist(KEYS.orders, [record, ...orders], setOrdersState);
    return record;
  };

  const addBooking = (booking) => {
    const record = {
      id: booking.id || randomCode('TN'),
      programId: booking.programId,
      programTitle: booking.programTitle,
      date: booking.date,
      time: booking.time,
      participants: Number(booking.participants) || 1,
      total: Number(booking.total) || 0,
      name: booking.name,
      phone: booking.phone,
      email: booking.email || '',
      comment: booking.comment || '',
      createdAt: new Date().toISOString(),
      cancelled: false,
    };
    persist(KEYS.bookings, [record, ...bookings], setBookingsState);
    return record;
  };

  const cancelBooking = (id) => {
    const next = bookings.map((booking) =>
      booking.id === id ? { ...booking, cancelled: true } : booking,
    );
    persist(KEYS.bookings, next, setBookingsState);
  };

  const getBookingStatus = (booking) => {
    if (booking.cancelled) return 'cancelled';
    if (!booking.date || !booking.time) return 'upcoming';
    const start = new Date(`${booking.date}T${booking.time}:00`);
    const program = programs[booking.programId];
    const duration = program ? program.duration : 90;
    const end = new Date(start.getTime() + duration * 60000);
    return end.getTime() < Date.now() ? 'done' : 'upcoming';
  };

  const getReviews = (perfumeId) => {
    const all = [...userReviews, ...seedReviews];
    const filtered = perfumeId ? all.filter((review) => review.perfumeId === perfumeId) : all;
    return filtered.slice().sort((a, b) => {
      const dateA = new Date(a.createdAt || a.date).getTime();
      const dateB = new Date(b.createdAt || b.date).getTime();
      return dateB - dateA;
    });
  };

  const addReview = (review) => {
    const record = {
      id: `u-${Date.now()}`,
      perfumeId: review.perfumeId,
      name: review.name,
      rating: Number(review.rating) || 5,
      verified: false,
      date: new Date().toISOString().slice(0, 10),
      createdAt: new Date().toISOString(),
      text: review.text,
    };
    persist(KEYS.reviews, [record, ...userReviews], setUserReviewsState);
    return record;
  };

  const getRating = (perfumeId) => {
    const reviews = getReviews(perfumeId);
    if (!reviews.length) return { average: 0, count: 0, distribution: [0, 0, 0, 0, 0] };
    const distribution = [0, 0, 0, 0, 0];
    let sum = 0;
    reviews.forEach((review) => {
      const rating = Math.max(1, Math.min(5, Number(review.rating) || 5));
      distribution[rating - 1] += 1;
      sum += rating;
    });
    return {
      average: Math.round((sum / reviews.length) * 10) / 10,
      count: reviews.length,
      distribution,
    };
  };

  const getBonusPoints = () => {
    const ordersSum = orders.reduce((sum, order) => sum + (Number(order.price) || 0), 0);
    const bookingsSum = bookings
      .filter((booking) => !booking.cancelled)
      .reduce((sum, booking) => sum + (Number(booking.total) || 0), 0);
    return Math.floor((ordersSum + bookingsSum) * 0.05);
  };

  const getStats = () => ({
    orders: orders.length,
    bookings: bookings.filter((booking) => getBookingStatus(booking) === 'upcoming').length,
    bonuses: getBonusPoints(),
  });

  const value = useMemo(
    () => ({
      profile,
      orders,
      bookings,
      userReviews,
      login,
      logout,
      saveProfile,
      addOrder,
      addBooking,
      cancelBooking,
      getBookingStatus,
      getReviews,
      addReview,
      getRating,
      getBonusPoints,
      getStats,
    }),
    [profile, orders, bookings, userReviews],
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) throw new Error('useShop должен использоваться внутри ShopProvider');
  return context;
};
