function asyncHandler(callback) {
   return function (request, response, nextHandler) {
      Promise.resolve(callback(request, response, nextHandler)).catch(nextHandler);
   };
}

export default asyncHandler;
