
import proxy from "express-http-proxy"

export const proxyWithHeaders=(serviceUrl)=>{
    return proxy(serviceUrl, {
    proxyReqPathResolver: (req) => {
      return req.originalUrl.replace(/^\/resume/, "");
    },

    proxyReqOptDecorator: (proxyReqOpts, srcReq) => {
      if (srcReq.user) {
        proxyReqOpts.headers["x-user-id"] = srcReq.user.userId;
      }

      return proxyReqOpts;
    },
  });
}