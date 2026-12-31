
import proxy from "express-http-proxy";

const proxyWithHeader = (serviceUrl) => {
  return proxy(serviceUrl, {
    proxyReqOptDecorator: (proxyReqOpts, req) => {
      const userId = req.user?.userId || req.user?._id;

      if (!userId) {
        throw new Error("MongoDB User ID is missing from session.");
      }

      proxyReqOpts.headers["x-user-id"] = String(userId);

      return proxyReqOpts;
    },
  });
};

export default proxyWithHeader;
