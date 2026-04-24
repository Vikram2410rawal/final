// All calls go through Next.js API proxy routes (no direct browser → Express calls)
// This avoids CORS issues and keeps credentials server-side.

export const apiClient = {
  async getCuratedResources(_userId: string) {
    const response = await fetch('/api/resources', {
      headers: { 'Content-Type': 'application/json' },
    });
    if (!response.ok) {
      throw new Error('Failed to fetch resources');
    }
    return response.json();
  },

  async createCuratedResources(_userId: string, subject: string) {
    const response = await fetch('/api/resources', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ subject }),
    });

    const data = await response.json();

    if (!response.ok) {
      if (data.error === 'RESOURCE_EXISTS') return data;
      throw {
        status: response.status,
        error: data.error,
        message: data.message,
        response: { data },
      };
    }
    return data;
  },

  async getStudyPlan(_userId: string) {
    const response = await fetch('/api/study-plan', {
      headers: { 'Content-Type': 'application/json' },
    });
    if (!response.ok) {
      throw new Error('Failed to fetch study plan');
    }
    return response.json();
  },

  async createStudyPlan(_userId: string, subject: string, examDate: string) {
    const response = await fetch('/api/study-plan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ subject, examDate }),
    });

    const data = await response.json();

    if (!response.ok) {
      if (data.error === 'PLAN_EXISTS') return data;
      throw {
        status: response.status,
        error: data.error,
        message: data.message,
        response: { data },
      };
    }
    return data;
  },

  async deleteStudyPlan(planId: string) {
    const response = await fetch(`/api/study-plan/${planId}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
    });

    const data = await response.json();

    if (!response.ok) {
      throw {
        status: response.status,
        error: data.error,
        message: data.message || 'Failed to delete plan',
        response: { data },
      };
    }
    return data;
  },

  async deleteCuratedResources(resourceId: string) {
    const response = await fetch(`/api/resources/${resourceId}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
    });
    if (!response.ok) {
      throw new Error('Failed to delete resources');
    }
    return response.json();
  },
};
