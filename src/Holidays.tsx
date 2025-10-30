import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import "tailwindcss";
import type { Country, Holiday } from "./types/types";

export default function Holidays() {
  const [selectedCountry, setSelectedCountry] = useState<string>("");

  async function fetchCountryList(): Promise<Country[]> {
    const response = await fetch(
      "https://openholidaysapi.org/Countries?languageIsoCode=en"
    );
    const data = await response.json();
    return data;
  }

  const { data: countryList } = useQuery<Country[]>({
    queryKey: ["countryList"],
    queryFn: fetchCountryList,
  });

  async function fetchHolidaysByCountry(
    selectedCountryCode: string | undefined
  ): Promise<Holiday[]> {
    const response = await fetch(
      `https://openholidaysapi.org/PublicHolidays?countryIsoCode=${selectedCountryCode}&validFrom=2023-01-01&validTo=2023-12-31&languageIsoCode=EN`
    );
    const data = await response.json();
    return data;
  }

  const { data: holidays } = useQuery<Holiday[]>({
    queryKey: ["holidaysByCountry", selectedCountry],
    queryFn: () => fetchHolidaysByCountry(selectedCountry),
    enabled: !!selectedCountry,
  });

  return (
    <div>
      <div>
        <div className="absolute">
          <label htmlFor="country-select" className="font-medium mr-2">
            Select a country to see its Holidays:
          </label>
          <select
            id="country-select"
            className="border rounded p-2"
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
          >
            <option value="">-- Choose a country --</option>
            {countryList?.map((country) => (
              <option key={country.isoCode} value={country.isoCode}>
                {country.name[0]?.text ?? "Unnamed Country"}
              </option>
            ))}
          </select>
        </div>
        <div className="absolute">
          <ul>
            {holidays?.map((holiday) => (
              <li key={holiday.id}>{holiday.name[0]?.text}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
