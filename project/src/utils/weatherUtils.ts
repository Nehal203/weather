export const getWeatherDescription = (weathercode: number): string => {
  const weatherCodes: Record<number, string> = {
    0: 'Clear Sky',
    1: 'Mainly Clear',
    2: 'Partly Cloudy',
    3: 'Overcast',
    45: 'Foggy',
    48: 'Depositing Rime Fog',
    51: 'Light Drizzle',
    53: 'Moderate Drizzle',
    55: 'Dense Drizzle',
    61: 'Slight Rain',
    63: 'Moderate Rain',
    65: 'Heavy Rain',
    71: 'Slight Snow',
    73: 'Moderate Snow',
    75: 'Heavy Snow',
    77: 'Snow Grains',
    80: 'Slight Rain Showers',
    81: 'Moderate Rain Showers',
    82: 'Violent Rain Showers',
    85: 'Slight Snow Showers',
    86: 'Heavy Snow Showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm with Slight Hail',
    99: 'Thunderstorm with Heavy Hail',
  };

  return weatherCodes[weathercode] || 'Unknown';
};

export const getWeatherIcon = (weathercode: number): string => {
  if (weathercode === 0 || weathercode === 1) return 'sun';
  if (weathercode === 2) return 'cloud-sun';
  if (weathercode === 3) return 'cloud';
  if (weathercode === 45 || weathercode === 48) return 'cloud-fog';
  if (weathercode >= 51 && weathercode <= 55) return 'cloud-drizzle';
  if (weathercode >= 61 && weathercode <= 65) return 'cloud-rain';
  if (weathercode >= 71 && weathercode <= 77) return 'snowflake';
  if (weathercode >= 80 && weathercode <= 82) return 'cloud-rain-wind';
  if (weathercode >= 85 && weathercode <= 86) return 'cloud-snow';
  if (weathercode >= 95 && weathercode <= 99) return 'cloud-lightning';
  return 'help-circle';
};

export const getBackgroundGradient = (weathercode: number): string => {
  if (weathercode === 0 || weathercode === 1) {
    return 'from-sky-400 via-blue-300 to-cyan-200';
  }
  if (weathercode === 2) {
    return 'from-slate-400 via-blue-300 to-sky-200';
  }
  if (weathercode === 3) {
    return 'from-slate-500 via-slate-400 to-slate-300';
  }
  if (weathercode === 45 || weathercode === 48) {
    return 'from-gray-400 via-gray-300 to-slate-200';
  }
  if (weathercode >= 51 && weathercode <= 65) {
    return 'from-slate-600 via-slate-500 to-slate-400';
  }
  if (weathercode >= 71 && weathercode <= 77) {
    return 'from-slate-300 via-blue-100 to-white';
  }
  if (weathercode >= 80 && weathercode <= 82) {
    return 'from-slate-700 via-slate-600 to-slate-500';
  }
  if (weathercode >= 85 && weathercode <= 86) {
    return 'from-slate-400 via-blue-200 to-white';
  }
  if (weathercode >= 95 && weathercode <= 99) {
    return 'from-slate-800 via-slate-700 to-slate-600';
  }
  return 'from-blue-400 via-cyan-300 to-teal-200';
};

export const formatTime = (timeString: string): string => {
  const date = new Date(timeString);
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
};

export const getCurrentHumidity = (hourlyData: { time: string[]; relativehumidity_2m: number[] }): number => {
  const currentTime = new Date().toISOString().split(':')[0] + ':00';
  const index = hourlyData.time.findIndex((time) => time.startsWith(currentTime.split('T')[0]));
  return index >= 0 ? hourlyData.relativehumidity_2m[index] : 0;
};
