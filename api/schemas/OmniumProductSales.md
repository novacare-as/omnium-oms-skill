# OmniumProductSales

Class used for product sales Statistics

**Fields:**

- `costSum`: List<[`OmniumValueAggregateOmniumBucket`](OmniumValueAggregateOmniumBucket.md)>, nullable — Total product cost
- `extendedPriceSum`: List<[`OmniumValueAggregateOmniumBucket`](OmniumValueAggregateOmniumBucket.md)>, nullable — Total sales price
- `quantityStats`: List<[`OmniumStatsAggregateOmniumBucket`](OmniumStatsAggregateOmniumBucket.md)>, nullable — Total quantity stats
- `returnedStats`: List<[`OmniumStatsAggregateOmniumBucket`](OmniumStatsAggregateOmniumBucket.md)>, nullable — Total number of return items stats
- `cancelledStats`: List<[`OmniumStatsAggregateOmniumBucket`](OmniumStatsAggregateOmniumBucket.md)>, nullable — Total number of cancelled items stats
- `storeTerms`: List<[`OmniumTermsAggregationDataListOmniumBucket`](OmniumTermsAggregationDataListOmniumBucket.md)>, nullable — Store/shop stat
- `salesChannelTerms`: List<[`OmniumTermsAggregationDataListOmniumBucket`](OmniumTermsAggregationDataListOmniumBucket.md)>, nullable — Sales channel stats
- `statusTerms`: List<[`OmniumTermsAggregationDataListOmniumBucket`](OmniumTermsAggregationDataListOmniumBucket.md)>, nullable — Status stats
- `profitChartSeries`: [`OmniumChart`](OmniumChart.md)
- `quantityChartSeries`: [`OmniumChart`](OmniumChart.md)

**Used directly by endpoints in:**

- [Products](../endpoints/products.md)
