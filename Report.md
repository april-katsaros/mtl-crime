# Performance of Montreal Crimes

## Introduction and Methodology

- We gathered data about app performance through lighthouse reports
- We generated reports on Chrome, Brave, and Edge
  - These were all generated for desktop
- We gathered general data in those three browsers, as well as Firefox
- We also used the dev tools performance tab and network tab to further investigate issues highlighted in the reports

#### Browser Versions
- Chrome: 142.0.7444.176 (Official Build) (64-bit)
- Brave: 1.84.141 (Official Build) (64-bit), Chromium 142.0.7444.176
- Edge: 142.0.3595.94 (Official build) (64-bit)
- Firefox: 145.0.1 (64-bit)

## Baseline Performance

### Lighthouse Reports
*NOTE: All of these reports were generated while the site was in development mode so some issues were resolved by running the production site instead*

#### Chrome Report
![Chrome Lighthouse Report](.report_assets/chrome_lighthouse.png)

#### Brave Report
![Brave Lighthouse Report](.report_assets/brave_lighthouse.png)

#### Edge Report
![Edge Lighthouse Report](.report_assets/edge_lighthouse.png)

Despite the fluctuating resulting numbers, all the lighthouse reports generally mentioned the following:
- There was slight layout shift in our filter aside
- The map tiles weren't all being cached, so there was a lot of unnecessary fetching for images that will never change
  - This is slightly noticable since as you're moving around the map the you don't immediately see the new tiles
- The tiles are all PNGs and it suggests using WebP or AVIF instead. (This is not something we have control over since the images are supplied by the library)
- The JSX files are quite large
  - This ended up only being an issue for our deployment site since for production the JS is all bundled
- There was an issue with chaining network requests


## Summary of Changes 

### Map View Pagination

Lead: April\
Link: [Map view pagination code](https://gitlab.com/dawson-cst-cohort-2026/520/section2/teams/TeamN-22-AprilNikita/520-project-katsaros-sheptukhin/-/merge_requests/40/diffs?commit_id=0cd57abfdca6d5e7437a8b6e1b85a9dda1e9dffa)

When taking the reports, I had hardcoded a couple of coordinates to display on the map. Previously, however, ALL 10,000 coordinates were being\ display on the map at a time. Although this wasn't reflected in any lighthouse report, it was CLEARLY visible just from interacting with the map.\ The map was very laggy and took several seconds to simply move it a little. Additionally, when investigating this using the performance tab and\ recording the performance on Firefox, it showed great lag spikes whenever the frame showed movement. After implementing this performance improvement there was little to no lag when moving the map.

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

### Greatest Changes
- The greatest impact within the map view came from the pagination changes
  - Although not reflected in the lighthouse report, measuring the performance showed great lag spikes upon moving the map
  - It was also clearly visible when interacting with the map
- The greatest impact within the chart view came from the intersection observer
  - It reduced page load time by replacing render expensive charts by placeholder HTML until they are ready to be seen
 
### What We Learnt
- There are some issues listed in reports that unfortunately cannot be fixed any further
  - e.g. Map tiles not being the browser preferred file format, there must be SOME CSS in order for the page to display properly
- The intersection observer interacts different in different browsers. Some requests are fetched sooner on certain browsers, and for some it doesn't work as well.
- Intersection Observer is not the only observer available, there is a Resize Observer that fires when elements resize or complete resizing
- Code can be requested to be executed in the next browser's repaint with requestAnimationFrame
- React hooks cannot be lazy loaded
