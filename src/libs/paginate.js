module.exports = async (page, limit, query, model) => {
    const docs = await model.find(query).countDocuments()
    const total = Math.ceil(docs / limit)
    const next = page + 1
    const prev = page - 1
    const hasNext = next < total ? true : false
    const hasPrev = prev > 0 ? true : false
    return { page, limit, total, next, prev, hasNext, hasPrev, }
}