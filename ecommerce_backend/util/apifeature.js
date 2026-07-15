class ApiFeatures {
  constructor(query, querystr) {
    this.query = query;
    this.querystr = querystr;
  }

  search() {
    const keyword = this.querystr.keyword
      ? {
          $or: [
            {
              name: {
                $regex: this.querystr.keyword.trim(),
                $options: "i",
              },
            },
            {
              description: {
                $regex: this.querystr.keyword.trim(),
                $options: "i",
              },
            },
            {
              category: {
                $regex: this.querystr.keyword.trim(),
                $options: "i",
              },
            },
            {
              subCategory: {
                $regex: this.querystr.keyword.trim(),
                $options: "i",
              },
            },
          ],
        }
      : {};
    this.query = this.query.find(keyword);
    return this;
  }

  filter() {
    const queryCopy = { ...this.querystr };

    // Removing fields from the query
    const removeFields = ["keyword", "page", "limit", "order"];
    removeFields.forEach((key) => delete queryCopy[key]);

    // Advanced filter for price, rating etc
    let queryStr = JSON.stringify(queryCopy);
    queryStr = queryStr.replace(/\b(gt|gte|lt|lte)\b/g, (key) => `$${key}`);

    this.query = this.query.find(JSON.parse(queryStr));
    return this;
  }

  pagination() {
    const page = parseInt(this.querystr.page, 10) || 1;
    const limit = parseInt(this.querystr.limit, 10) || 10; // Default limit is 10
    const skip = limit * (page - 1);

    this.query = this.query.limit(limit).skip(skip);
    return this;
  }

  byPriceSort() {
    const order = parseInt(this.querystr.order, 10) || -1; // Default sort order is descending
    this.query = this.query.sort({ price: order });
    return this;
  }

  byCreateAtSort() {
    const order = parseInt(this.querystr.order, 10) || -1; // Default sort order is descending
    this.query = this.query.sort({ stock: order });
    return this;
  }
}

module.exports = ApiFeatures;
