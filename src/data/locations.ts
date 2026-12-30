export interface City {
  name: string;
  slug: string;
}

export interface StateData {
  name: string;
  slug: string;
  abbr: string;
  cities: City[];
}

function city(name: string): City {
  return { name, slug: name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') };
}

export const states: StateData[] = [
  { name: 'Alabama', slug: 'alabama', abbr: 'AL', cities: [city('Birmingham'), city('Huntsville'), city('Mobile'), city('Montgomery'), city('Tuscaloosa')] },
  { name: 'Alaska', slug: 'alaska', abbr: 'AK', cities: [city('Anchorage'), city('Fairbanks'), city('Juneau'), city('Sitka'), city('Wasilla')] },
  { name: 'Arizona', slug: 'arizona', abbr: 'AZ', cities: [city('Phoenix'), city('Tucson'), city('Mesa'), city('Chandler'), city('Scottsdale')] },
  { name: 'Arkansas', slug: 'arkansas', abbr: 'AR', cities: [city('Little Rock'), city('Fayetteville'), city('Fort Smith'), city('Springdale'), city('Jonesboro')] },
  { name: 'California', slug: 'california', abbr: 'CA', cities: [city('Los Angeles'), city('San Diego'), city('San Jose'), city('San Francisco'), city('Fresno')] },
  { name: 'Colorado', slug: 'colorado', abbr: 'CO', cities: [city('Denver'), city('Colorado Springs'), city('Aurora'), city('Fort Collins'), city('Lakewood')] },
  { name: 'Connecticut', slug: 'connecticut', abbr: 'CT', cities: [city('Bridgeport'), city('New Haven'), city('Hartford'), city('Stamford'), city('Waterbury')] },
  { name: 'Delaware', slug: 'delaware', abbr: 'DE', cities: [city('Wilmington'), city('Dover'), city('Newark'), city('Middletown'), city('Smyrna')] },
  { name: 'Florida', slug: 'florida', abbr: 'FL', cities: [city('Jacksonville'), city('Miami'), city('Tampa'), city('Orlando'), city('St. Petersburg')] },
  { name: 'Georgia', slug: 'georgia', abbr: 'GA', cities: [city('Atlanta'), city('Augusta'), city('Columbus'), city('Macon'), city('Savannah')] },
  { name: 'Hawaii', slug: 'hawaii', abbr: 'HI', cities: [city('Honolulu'), city('Pearl City'), city('Hilo'), city('Kailua'), city('Waipahu')] },
  { name: 'Idaho', slug: 'idaho', abbr: 'ID', cities: [city('Boise'), city('Meridian'), city('Nampa'), city('Idaho Falls'), city('Caldwell')] },
  { name: 'Illinois', slug: 'illinois', abbr: 'IL', cities: [city('Chicago'), city('Aurora'), city('Joliet'), city('Naperville'), city('Rockford')] },
  { name: 'Indiana', slug: 'indiana', abbr: 'IN', cities: [city('Indianapolis'), city('Fort Wayne'), city('Evansville'), city('South Bend'), city('Carmel')] },
  { name: 'Iowa', slug: 'iowa', abbr: 'IA', cities: [city('Des Moines'), city('Cedar Rapids'), city('Davenport'), city('Sioux City'), city('Iowa City')] },
  { name: 'Kansas', slug: 'kansas', abbr: 'KS', cities: [city('Wichita'), city('Overland Park'), city('Kansas City'), city('Olathe'), city('Topeka')] },
  { name: 'Kentucky', slug: 'kentucky', abbr: 'KY', cities: [city('Louisville'), city('Lexington'), city('Bowling Green'), city('Owensboro'), city('Covington')] },
  { name: 'Louisiana', slug: 'louisiana', abbr: 'LA', cities: [city('New Orleans'), city('Baton Rouge'), city('Shreveport'), city('Lafayette'), city('Lake Charles')] },
  { name: 'Maine', slug: 'maine', abbr: 'ME', cities: [city('Portland'), city('Lewiston'), city('Bangor'), city('South Portland'), city('Auburn')] },
  { name: 'Maryland', slug: 'maryland', abbr: 'MD', cities: [city('Baltimore'), city('Columbia'), city('Germantown'), city('Silver Spring'), city('Waldorf')] },
  { name: 'Massachusetts', slug: 'massachusetts', abbr: 'MA', cities: [city('Boston'), city('Worcester'), city('Springfield'), city('Lowell'), city('Cambridge')] },
  { name: 'Michigan', slug: 'michigan', abbr: 'MI', cities: [city('Detroit'), city('Grand Rapids'), city('Warren'), city('Sterling Heights'), city('Ann Arbor')] },
  { name: 'Minnesota', slug: 'minnesota', abbr: 'MN', cities: [city('Minneapolis'), city('Saint Paul'), city('Rochester'), city('Duluth'), city('Bloomington')] },
  { name: 'Mississippi', slug: 'mississippi', abbr: 'MS', cities: [city('Jackson'), city('Gulfport'), city('Southaven'), city('Hattiesburg'), city('Biloxi')] },
  { name: 'Missouri', slug: 'missouri', abbr: 'MO', cities: [city('Kansas City'), city('Saint Louis'), city('Springfield'), city('Independence'), city('Columbia')] },
  { name: 'Montana', slug: 'montana', abbr: 'MT', cities: [city('Billings'), city('Missoula'), city('Great Falls'), city('Bozeman'), city('Butte')] },
  { name: 'Nebraska', slug: 'nebraska', abbr: 'NE', cities: [city('Omaha'), city('Lincoln'), city('Bellevue'), city('Grand Island'), city('Kearney')] },
  { name: 'Nevada', slug: 'nevada', abbr: 'NV', cities: [city('Las Vegas'), city('Henderson'), city('Reno'), city('North Las Vegas'), city('Sparks')] },
  { name: 'New Hampshire', slug: 'new-hampshire', abbr: 'NH', cities: [city('Manchester'), city('Nashua'), city('Concord'), city('Derry'), city('Dover')] },
  { name: 'New Jersey', slug: 'new-jersey', abbr: 'NJ', cities: [city('Newark'), city('Jersey City'), city('Paterson'), city('Elizabeth'), city('Edison')] },
  { name: 'New Mexico', slug: 'new-mexico', abbr: 'NM', cities: [city('Albuquerque'), city('Las Cruces'), city('Rio Rancho'), city('Santa Fe'), city('Roswell')] },
  { name: 'New York', slug: 'new-york', abbr: 'NY', cities: [city('New York City'), city('Buffalo'), city('Rochester'), city('Yonkers'), city('Syracuse')] },
  { name: 'North Carolina', slug: 'north-carolina', abbr: 'NC', cities: [city('Charlotte'), city('Raleigh'), city('Greensboro'), city('Durham'), city('Winston-Salem')] },
  { name: 'North Dakota', slug: 'north-dakota', abbr: 'ND', cities: [city('Fargo'), city('Bismarck'), city('Grand Forks'), city('Minot'), city('West Fargo')] },
  { name: 'Ohio', slug: 'ohio', abbr: 'OH', cities: [city('Columbus'), city('Cleveland'), city('Cincinnati'), city('Toledo'), city('Akron')] },
  { name: 'Oklahoma', slug: 'oklahoma', abbr: 'OK', cities: [city('Oklahoma City'), city('Tulsa'), city('Norman'), city('Broken Arrow'), city('Edmond')] },
  { name: 'Oregon', slug: 'oregon', abbr: 'OR', cities: [city('Portland'), city('Salem'), city('Eugene'), city('Gresham'), city('Hillsboro')] },
  { name: 'Pennsylvania', slug: 'pennsylvania', abbr: 'PA', cities: [city('Philadelphia'), city('Pittsburgh'), city('Allentown'), city('Erie'), city('Reading')] },
  { name: 'Rhode Island', slug: 'rhode-island', abbr: 'RI', cities: [city('Providence'), city('Cranston'), city('Warwick'), city('Pawtucket'), city('East Providence')] },
  { name: 'South Carolina', slug: 'south-carolina', abbr: 'SC', cities: [city('Charleston'), city('Columbia'), city('North Charleston'), city('Mount Pleasant'), city('Rock Hill')] },
  { name: 'South Dakota', slug: 'south-dakota', abbr: 'SD', cities: [city('Sioux Falls'), city('Rapid City'), city('Aberdeen'), city('Brookings'), city('Watertown')] },
  { name: 'Tennessee', slug: 'tennessee', abbr: 'TN', cities: [city('Nashville'), city('Memphis'), city('Knoxville'), city('Chattanooga'), city('Clarksville')] },
  { name: 'Texas', slug: 'texas', abbr: 'TX', cities: [city('Houston'), city('San Antonio'), city('Dallas'), city('Austin'), city('Fort Worth')] },
  { name: 'Utah', slug: 'utah', abbr: 'UT', cities: [city('Salt Lake City'), city('West Valley City'), city('Provo'), city('West Jordan'), city('Orem')] },
  { name: 'Vermont', slug: 'vermont', abbr: 'VT', cities: [city('Burlington'), city('Essex'), city('South Burlington'), city('Colchester'), city('Rutland')] },
  { name: 'Virginia', slug: 'virginia', abbr: 'VA', cities: [city('Virginia Beach'), city('Norfolk'), city('Chesapeake'), city('Richmond'), city('Newport News')] },
  { name: 'Washington', slug: 'washington', abbr: 'WA', cities: [city('Seattle'), city('Spokane'), city('Tacoma'), city('Vancouver'), city('Bellevue')] },
  { name: 'West Virginia', slug: 'west-virginia', abbr: 'WV', cities: [city('Charleston'), city('Huntington'), city('Morgantown'), city('Parkersburg'), city('Wheeling')] },
  { name: 'Wisconsin', slug: 'wisconsin', abbr: 'WI', cities: [city('Milwaukee'), city('Madison'), city('Green Bay'), city('Kenosha'), city('Racine')] },
  { name: 'Wyoming', slug: 'wyoming', abbr: 'WY', cities: [city('Cheyenne'), city('Casper'), city('Laramie'), city('Gillette'), city('Rock Springs')] },
];

export function getState(slug: string): StateData | undefined {
  return states.find(s => s.slug === slug);
}

export function getCity(stateSlug: string, citySlug: string): { state: StateData; city: City } | undefined {
  const state = getState(stateSlug);
  if (!state) return undefined;
  const city = state.cities.find(c => c.slug === citySlug);
  if (!city) return undefined;
  return { state, city };
}
