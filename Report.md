# Performance of Montreal Crimes

## Introduction and Methodology

<!-- Briefly state how you gathered data about app performance, and in what environment 
(which browsers, what browser versions, what kind of device, OS,
width and height of viewport as reported in the console with `window.screen`) -->
We gathered data about app performance through lighthouse reports. We generated reports on chrome, brave, and edge

![Chrome Lighthouse Report](report_assets/chrome_lighthouse.png)

![Brave Lighthouse Report](report_assets/brave_lighthouse.png)

![Edge Lighthouse Report](report_assets/edge_lighthouse.png)

## Baseline Performance

### Lighthouse Reports
Despite the fluctuating resulting numbers, all the lighthouse reports generally mentioned the following:
- There was slight layout shift in our filter aside
- The map tiles weren't all being cached, so there was a lot of unnecessary fetching for images that will never change
  - This is slightly noticable since as you're moving around the map the you don't immediately see the new tiles
- The tiles are all PNGs and it suggests using WebP or AVIF instead. (This is not something we have control over since the images are supplied by the library)
- The JSX files are quite large


## Summary of Changes 

<!-- Briefly describe each change and the impact it had on performance (be specific). If there
was no performance improvement, explain why that might be the case -->

### Map View Pagination

Lead: April\
Link: [Map view pagination code](https://gitlab.com/dawson-cst-cohort-2026/520/section2/teams/TeamN-22-AprilNikita/520-project-katsaros-sheptukhin/-/merge_requests/40/diffs?commit_id=0cd57abfdca6d5e7437a8b6e1b85a9dda1e9dffa)

When taking the reports, I had hardcoded a couple of coordinates to display on the map. Previously, however, ALL 10,000 coordinates were being display on the map at a time. Although I didn't take generate a proper report while the view was in this state, it was CLEARLY visible just from interacting with the map. The map was very laggy and took several seconds to simply move it a little. After implementing this performance improvement there was little to no lag when moving the map.

### Client-Side Caching

Lead: April\
Link: [Client-side caching code](https://gitlab.com/dawson-cst-cohort-2026/520/section2/teams/TeamN-22-AprilNikita/520-project-katsaros-sheptukhin/-/merge_requests/47/diffs?commit_id=0a6d0559158d524fcc80723433d52e7ae31b25fe)

This change had a slight visual performance increase. After implementing it any queries that were done for the first time caused a minor pause, but anything following that was super quick, with no loading time. Sinced our dataset is completely static, I cached all of our queries for max-age of a year. I also added an ETag to each response header. This allows for already cached reponses to be identified with a hash, so if another response is the same that response will be returned to avoid unnecessary fetches.

### Server side caching

Lead: Nikita\
Link: [Server-side Caching code](https://gitlab.com/dawson-cst-cohort-2026/520/section2/teams/TeamN-22-AprilNikita/520-project-katsaros-sheptukhin/-/merge_requests/42/diffs?commit_id=176d35ba59330506e3d9f8a5f3b6841a03717fca)

- I implemented server side memory caching with node cache
- I cache endpoints by parsed endpoint and params as keys
- I cache the endpoint data for 12 hours to avoid excessive memory usage (in case of scaling)
- I applied cache in the server, because the data does not change dynamically
- I dont need to look it up at the database at every request
- Response time dropped from 3 digit numbers to at most very low 2 digit numbers
  - Observed in the Network tab in Dev Tools
  - Observed in Catchpoint in Opportunities

### Lazy loaded charts

Lead: Nikita\
Link: [Original Lazy Loaded charts with IntersectionObserver](https://gitlab.com/dawson-cst-cohort-2026/520/section2/teams/TeamN-22-AprilNikita/520-project-katsaros-sheptukhin/-/merge_requests/37/diffs#2689ee157e57ed0b189edad1dd151a34aaa54b28)\
Link: [Reworked Lazy Loaded charts](https://gitlab.com/dawson-cst-cohort-2026/520/section2/teams/TeamN-22-AprilNikita/520-project-katsaros-sheptukhin/-/merge_requests/48/diffs#2689ee157e57ed0b189edad1dd151a34aaa54b28)\

- I applied suspense and lazy loading to my ChartsView and ChartHandler, since they appear below the fold
- I don't need them in the initial load
- Each chart is rendered independently with IntersectionObserver
  - Each chart performs two requests, so it would make sense to request only when the chart is about to be seen
-  The excessive requests were observed in the Network Tab in Dev Tools


## Attempted Changes

### Fixing Map Tile Caching

Lead: April

- I found some documentation for CachedTileLayer that could replace TileLayer
- After some issues I did some more research
- I discovered that React-Leaflet actually does some caching by itself
- I observed in the network tab that the tiles are indeed being cached
- I decided to not make any changes to the Map view since the map caching already done was the most that could be done

### Switching from fetch() to SWR

Lead: Nikita

- I attempted to switch to swr in my chart components which are 
  - below the fold
  - rendered conditionally
- SWR imposes a hook architecture, e.g.
  - Cannot lazy load a hook
  - Forcing to load swr library even if **charts are not ready**
- It does not make sense within my usage, because I rely on conditional rendering
- For my use case, SWR drops the performance by increasing the load time


### Fixing Network Dependency Tree Issue with Fetching Filter options

Lead: Nikita

- I attempted to optimize the querying of all available options for filters
- I wrote a specific endpoint
- I wrote a specific query
- The execution time did not reduce
- I observed this issue in the Lighthouse report under the `Avoid chaining critical requests` dropdown

## Conclusion

<!-- Summarize which changes had the greatest impact, note any surprising results and list 2-3 main 
things you learned from this experience. -->