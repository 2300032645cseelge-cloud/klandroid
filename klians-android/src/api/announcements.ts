import API from './index';

export const announcementsAPI = {
  // Get all announcements
  getAnnouncements: async () => {
    try {
      const response = await API.get('/announcements');
      return response.data.announcements;
    } catch (error) {
      console.error('Error fetching announcements:', error);
      throw error;
    }
  },

  // Get unread count
  getUnreadCount: async () => {
    try {
      const response = await API.get('/announcements/unread-count');
      return response.data.unreadCount;
    } catch (error) {
      console.error('Error fetching unread count:', error);
      throw error;
    }
  },

  // Create announcement
  createAnnouncement: async (data: any) => {
    try {
      const response = await API.post('/announcements', data);
      return response.data.announcement;
    } catch (error) {
      console.error('Error creating announcement:', error);
      throw error;
    }
  },

  // Mark as read
  markAsRead: async (announcementId: string) => {
    try {
      const response = await API.put(`/announcements/read/${announcementId}`, {});
      return response.data.announcement;
    } catch (error) {
      console.error('Error marking announcement as read:', error);
      throw error;
    }
  },

  // Update announcement
  updateAnnouncement: async (announcementId: string, data: any) => {
    try {
      const response = await API.put(`/announcements/${announcementId}`, data);
      return response.data.announcement;
    } catch (error) {
      console.error('Error updating announcement:', error);
      throw error;
    }
  },

  // Delete announcement
  deleteAnnouncement: async (announcementId: string) => {
    try {
      const response = await API.delete(`/announcements/${announcementId}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting announcement:', error);
      throw error;
    }
  },
};
