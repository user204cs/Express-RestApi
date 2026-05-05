const logger = (req, res, next) => {
  const start = Date.now();
  const time  = new Date().toISOString();

  res.on("finish", () => {
    const duration = Date.now() - start;
    const status   = res.statusCode;
    const color    = status >= 500 ? "\x1b[31m"
                   : status >= 400 ? "\x1b[33m"
                   : "\x1b[32m";
    console.log(`${color}[${time}] ${req.method.padEnd(7)} ${req.url.padEnd(30)} ${status}  ${duration}ms\x1b[0m`);
  });

  next();
};
module.exports = logger;