import api from './api';

export const createPickup = async (pickupData) => {
  const { data } = await api.post('/api/pickups', pickupData);
  return data;
};

export const getImpactStats = async () => {
  const { data } = await api.get('/api/pickups/impact');
  return data;
};

export const getPickupHistory = async () => {
  const { data } = await api.get('/api/pickups/impact');
  return data.recentPickups || [];
};
