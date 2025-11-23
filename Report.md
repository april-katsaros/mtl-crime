# Performance of Montreal Crimes

## Introduction and Methodology

<!-- Briefly state how you gathered data about app performance, and in what environment 
(which browsers, what browser versions, what kind of device, OS,
width and height of viewport as reported in the console with `window.screen`) -->
We gathered data about app performance through lighthouse reports. We generated reports on chrome, brave, edge, and firefox

![Chrome Lighthouse Report](chrome_lighthouse.png)

![Brave Lighthouse Report](brave_lighthouse.png)

![Edge Lighthouse Report](edge_lighthouse.png)

## Baseline Performance

### Lighthouse Reports
Despite the fluctuating resulting numbers, all the lighthouse reports generally mentioned the following:
- There was slight layout shift in our filter aside
- The images weren't being cached, so there was a lot of unnecessary fetching for images that will never change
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

This change had a slight visual performance increase. After implementing it any queries that were done for the first time caused a minor pause, but anything following that was super quick, with no loading time.

### <!-- Change n -->

Lead: <!-- name of main contributor to this change -->
Link: <!-- gitlab url to specific lines of code -->

## Conclusion

<!-- Summarize which changes had the greatest impact, note any surprising results and list 2-3 main 
things you learned from this experience. -->