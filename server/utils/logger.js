const log = (level, message, meta = {}) => {
  const entry = {
    timestamp: new Date().toISOString(),
    level,
    message,
    ...meta,
  }
  console.log(JSON.stringify(entry))
}

exports.info = (msg, meta) => log('INFO', msg, meta)
exports.error = (msg, meta) => log('ERROR', msg, meta)
exports.warn = (msg, meta) => log('WARN', msg, meta)
