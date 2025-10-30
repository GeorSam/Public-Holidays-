export interface Country {
  isoCode: string;
  name: CountryNames[];
  officialLanguages: string[];
}

export interface Holiday {
  id: string;
  startDate: string;
  endDate: string;
  type: string;
  name: HolidayNames[];
  regionalScope: string;
  temporalScope: string;
  nationwide: boolean;
  subdivisions?: Subdivisions[];
}

interface CountryNames {
  language: string;
  text: string;
}

interface HolidayNames {
  language: string;
  text: string;
}

interface Subdivisions {
  code: string;
  shortName: string;
}
