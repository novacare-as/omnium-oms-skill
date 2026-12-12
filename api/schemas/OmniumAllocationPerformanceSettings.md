# OmniumAllocationPerformanceSettings

Limits on how much work one allocation run does.

**Fields:**

- `topKStarts`: integer (int32), nullable — Seeds taken from each objective family when generating split plans.
- `maxPlans`: integer (int32), nullable — The most plans one run builds, and so scores and returns. Whole-order plans count toward it, and when split plans are evaluated as well they leave up to half of it to the split search. Defaults to 50, also for 0 or less.
- `repairIterations`: integer (int32), nullable — How many times segmentation may run again after plan rules rejected every plan.
