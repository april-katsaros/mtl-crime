# Web Project

Description:\
Explore Montreal's crime data from 2020 to 2021 in an engaging and interactive way! Visualize incidents on a map or dive into the data with charts. Our web app is accessible from your phone, tablet and laptop.\

![Desktop View](.readme_assets/full_site_display.mp4)

![Mobile View](.readme_assets/full_site_mobile_display.mp4)

![Map Paginate](.readme_assets/map_paginate_nofilter.mp4)

![Map Filter](.readme_assets/map_filter.mp4)

![Chart View](.readme_assets/chart_display.mp4)

## Structure

At the root you will see\
![Root level file structure](.readme_assets/root_struct.png)

In the client directory you will see\
![Client directory file structure](.readme_assets/client_struct.png)

In the server directory you will see\
![Server directory file structure](.readme_assets/server_struct.png)

## Setup

To install all the dependencies and build the React app run:

```bash
npm run build
```

## To run the app

### Just the client

```bash
cd client
npm run dev
```

### Just the server

```bash
cd server
npm run dev
```

### Client and Server

```bash
npm run build
cd server
node bin/www
```