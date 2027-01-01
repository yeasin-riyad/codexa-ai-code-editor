import axios from "axios";

const PROJECT_SERVICE_URL = process.env.PROJECT_SERVICE_URL;

export const verifyProjectOwnership = async (projectId, userId) => {
  try {
    const response = await axios.get(
      `${PROJECT_SERVICE_URL}/internal/projects/${projectId}/verify`,
      {
        headers: {
          "x-user-id": userId,
          "x-internal-secret": process.env.INTERNAL_SERVICE_SECRET,
        },
        timeout: 5000,
      }
    );

    return response.data.success && response.data.owned;
  } catch (error) {
    if (error.response?.status === 404) {
      return false;
    }

    throw error;
  }
};