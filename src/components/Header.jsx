function getGreeting(hour) {
  if (hour >= 5 && hour < 12) return "Good morning";
  if (hour >= 12 && hour < 18) return "Good afternoon";
  return "Good evening";
}

export default function Header({hour}){
    return<h1 className="flex justify-center my-40 text-gray-500 text-2xl">{getGreeting(hour)}</h1>
}
