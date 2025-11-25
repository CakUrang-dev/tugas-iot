export const cctvData = [
  {
    id: 1,
    location: "Merdeka Street",
    level: "Heavy",
    percentage: 85,
    trend: "up",
    lastUpdate: "2 min ago",
    coordinates: "6.2088° S, 106.8456° E"
  },
  {
    id: 2,
    location: "Sudirman Avenue",
    level: "Moderate",
    percentage: 60,
    trend: "stable",
    lastUpdate: "5 min ago",
    coordinates: "6.2088° S, 106.8456° E"
  },
  {
    id: 3,
    location: "Diponegoro Road",
    level: "Light",
    percentage: 30,
    trend: "down",
    lastUpdate: "1 min ago",
    coordinates: "6.2088° S, 106.8456° E"
  },
  {
    id: 4,
    location: "City Center",
    level: "Heavy",
    percentage: 78,
    trend: "up",
    lastUpdate: "3 min ago",
    coordinates: "6.2088° S, 106.8456° E"
  },
  {
    id: 5,
    location: "Highway Exit",
    level: "Moderate",
    percentage: 55,
    trend: "stable",
    lastUpdate: "4 min ago",
    coordinates: "6.2088° S, 106.8456° E"
  }
];

export const chartData = {
  labels: ["06:00", "08:00", "10:00", "12:00", "14:00", "16:00", "18:00"],
  datasets: [
    {
      data: [30, 45, 65, 85, 75, 90, 70],
      color: (opacity = 1) => `rgba(26, 35, 126, ${opacity})`,
      strokeWidth: 2
    }
  ],
  legend: ["Traffic Density %"]
};

export const cameraFeeds = [
  {
    id: 1,
    location: "Merdeka Street",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400",
    status: "Active",
    vehicles: 45
  },
  {
    id: 2,
    location: "Sudirman Avenue",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
    status: "Active",
    vehicles: 32
  },
  {
    id: 3,
    location: "Diponegoro Road",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400",
    status: "Active",
    vehicles: 18
  }
];