import axios from "axios";
import dotenv from "dotenv";
dotenv.config();


const PROJECT_SERVICE_URL = process.env.PROJECT_SERVICE_URL;

export const verifyProjectOwnership = async (projectId, userId) => {
  if (!PROJECT_SERVICE_URL) {
    throw new Error(
      "PROJECT_SERVICE_URL is missing in File Service environment variables."
    );
  }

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

    return (
      response.data?.success === true &&
      response.data?.owned === true
    );
  } catch (error) {
    if (error.response?.status === 404) {
      return false;
    }

    console.error(
      "Project ownership verification failed:",
      error.response?.data || error.message
    );

    const serviceError = new Error("Project Service unavailable.");
    serviceError.code = "PROJECT_SERVICE_UNAVAILABLE";

    throw serviceError;
  }
};