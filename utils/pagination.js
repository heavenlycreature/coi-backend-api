function getPagination(query) {
  const page = Math.max(1, parseInt(query.page || '1', 10));
  const pageSize = Math.min(100, Math.max(1, parseInt(query.pageSize || '12', 10)));
  return { page, pageSize, skip: (page - 1) * pageSize, take: pageSize };
}
function meta(total, page, pageSize) {
  return { total, page, pageSize, totalPages: Math.ceil(total / pageSize) };
}
module.exports = { getPagination, meta };