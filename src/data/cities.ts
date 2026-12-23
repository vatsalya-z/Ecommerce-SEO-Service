/**
 * Seed list of the city architecture. Names only reserve URLs: a city gets a page
 * when its status is raised in content/locations. Extend this towards 600+ from an
 * authoritative source (e.g. the Census or the Local Government Directory).
 */
export const citiesByState: Record<string, string[]> = {
  "andhra-pradesh": ["Visakhapatnam", "Vijayawada", "Guntur", "Nellore", "Tirupati"],
  assam: ["Guwahati", "Silchar", "Dibrugarh"],
  bihar: ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur"],
  chhattisgarh: ["Raipur", "Bhilai", "Bilaspur"],
  goa: ["Panaji", "Margao"],
  gujarat: ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar", "Jamnagar", "Gandhinagar"],
  haryana: ["Gurugram", "Faridabad", "Panipat", "Ambala", "Karnal", "Hisar", "Rohtak", "Sonipat"],
  "himachal-pradesh": ["Shimla", "Dharamshala", "Solan"],
  jharkhand: ["Ranchi", "Jamshedpur", "Dhanbad", "Bokaro"],
  karnataka: ["Bengaluru", "Mysuru", "Mangaluru", "Hubballi", "Belagavi"],
  kerala: ["Kochi", "Thiruvananthapuram", "Kozhikode", "Thrissur", "Kollam"],
  "madhya-pradesh": ["Indore", "Bhopal", "Jabalpur", "Gwalior", "Ujjain"],
  maharashtra: ["Mumbai", "Pune", "Nagpur", "Nashik", "Thane", "Navi Mumbai", "Aurangabad", "Solapur", "Kolhapur"],
  odisha: ["Bhubaneswar", "Cuttack", "Rourkela"],
  punjab: ["Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Mohali"],
  rajasthan: ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Ajmer", "Bikaner"],
  "tamil-nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem", "Tiruppur", "Erode"],
  telangana: ["Hyderabad", "Warangal", "Nizamabad"],
  tripura: ["Agartala"],
  "uttar-pradesh": ["Noida", "Ghaziabad", "Lucknow", "Kanpur", "Agra", "Varanasi", "Meerut", "Prayagraj", "Bareilly", "Aligarh", "Moradabad", "Gorakhpur", "Firozabad", "Mirzapur"],
  uttarakhand: ["Dehradun", "Haridwar", "Haldwani"],
  "west-bengal": ["Kolkata", "Howrah", "Siliguri", "Durgapur", "Asansol"],
  "jammu-and-kashmir": ["Srinagar", "Jammu"],
};
