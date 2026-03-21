import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Phone } from 'lucide-react';

const countries = [
  { code: 'MG', name: 'Madagascar', flag: '🇲🇬', dialCode: '+261', placeholder: '34 123 45' },
  { code: 'FR', name: 'France', flag: '🇫🇷', dialCode: '+33', placeholder: '6 12 34 56 78' },
  { code: 'US', name: 'États-Unis', flag: '🇺🇸', dialCode: '+1', placeholder: '(555) 123-4567' },
  { code: 'GB', name: 'Royaume-Uni', flag: '🇬🇧', dialCode: '+44', placeholder: '7700 900123' },
  { code: 'DE', name: 'Allemagne', flag: '🇩🇪', dialCode: '+49', placeholder: '151 12345678' },
  { code: 'IT', name: 'Italie', flag: '🇮🇹', dialCode: '+39', placeholder: '312 3456789' },
  { code: 'ES', name: 'Espagne', flag: '🇪🇸', dialCode: '+34', placeholder: '612 34 56 78' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦', dialCode: '+1', placeholder: '416-123-4567' },
  { code: 'AU', name: 'Australie', flag: '🇦🇺', dialCode: '+61', placeholder: '412 345 678' },
  { code: 'JP', name: 'Japon', flag: '🇯🇵', dialCode: '+81', placeholder: '90-1234-5678' },
  { code: 'CN', name: 'Chine', flag: '🇨🇳', dialCode: '+86', placeholder: '138 0013 8000' },
  { code: 'IN', name: 'Inde', flag: '🇮🇳', dialCode: '+91', placeholder: '98765 43210' },
  { code: 'BR', name: 'Brésil', flag: '🇧🇷', dialCode: '+55', placeholder: '(11) 98765-4321' },
  { code: 'ZA', name: 'Afrique du Sud', flag: '🇿🇦', dialCode: '+27', placeholder: '082 123 4567' },
  { code: 'KE', name: 'Kenya', flag: '🇰🇪', dialCode: '+254', placeholder: '712 345678' },
  { code: 'EG', name: 'Égypte', flag: '🇪🇬', dialCode: '+20', placeholder: '010 1234 5678' },
  { code: 'MA', name: 'Maroc', flag: '🇲🇦', dialCode: '+212', placeholder: '612-345678' },
  { code: 'DZ', name: 'Algérie', flag: '🇩🇿', dialCode: '+213', placeholder: '05 123 45 67' },
  { code: 'TN', name: 'Tunisie', flag: '🇹🇳', dialCode: '+216', placeholder: '98 123 456' },
  { code: 'CH', name: 'Suisse', flag: '🇨🇭', dialCode: '+41', placeholder: '079 123 45 67' },
  { code: 'BE', name: 'Belgique', flag: '🇧🇪', dialCode: '+32', placeholder: '0470 12 34 56' },
  { code: 'NL', name: 'Pays-Bas', flag: '🇳🇱', dialCode: '+31', placeholder: '06 12345678' },
  { code: 'SE', name: 'Suède', flag: '🇸🇪', dialCode: '+46', placeholder: '070-123 45 67' },
  { code: 'NO', name: 'Norvège', flag: '🇳🇴', dialCode: '+47', placeholder: '123 45 678' },
  { code: 'DK', name: 'Danemark', flag: '🇩🇰', dialCode: '+45', placeholder: '12 34 56 78' },
  { code: 'FI', name: 'Finlande', flag: '🇫🇮', dialCode: '+358', placeholder: '041 234 5678' },
  { code: 'RU', name: 'Russie', flag: '🇷🇺', dialCode: '+7', placeholder: '912 345-67-89' },
  { code: 'TR', name: 'Turquie', flag: '🇹🇷', dialCode: '+90', placeholder: '532 123 45 67' },
  { code: 'IL', name: 'Israël', flag: '🇮🇱', dialCode: '+972', placeholder: '052-123-4567' },
  { code: 'SA', name: 'Arabie Saoudite', flag: '🇸🇦', dialCode: '+966', placeholder: '05 123 4567' },
  { code: 'AE', name: 'Émirats Arabes Unis', flag: '🇦🇪', dialCode: '+971', placeholder: '050 123 4567' },
  { code: 'SG', name: 'Singapour', flag: '🇸🇬', dialCode: '+65', placeholder: '8123 4567' },
  { code: 'MY', name: 'Malaisie', flag: '🇲🇾', dialCode: '+60', placeholder: '012-345 6789' },
  { code: 'TH', name: 'Thaïlande', flag: '🇹🇭', dialCode: '+66', placeholder: '081 234 5678' },
  { code: 'VN', name: 'Vietnam', flag: '🇻🇳', dialCode: '+84', placeholder: '091 234 5678' },
  { code: 'PH', name: 'Philippines', flag: '🇵🇭', dialCode: '+63', placeholder: '0912 345 6789' },
  { code: 'ID', name: 'Indonésie', flag: '🇮🇩', dialCode: '+62', placeholder: '0812-3456-7890' },
  { code: 'NZ', name: 'Nouvelle-Zélande', flag: '🇳🇿', dialCode: '+64', placeholder: '021 123 4567' },
  { code: 'MX', name: 'Mexique', flag: '🇲🇽', dialCode: '+52', placeholder: '55 1234 5678' },
  { code: 'AR', name: 'Argentine', flag: '🇦🇷', dialCode: '+54', placeholder: '11 1234-5678' },
  { code: 'CL', name: 'Chili', flag: '🇨🇱', dialCode: '+56', placeholder: '9 1234 5678' },
  { code: 'CO', name: 'Colombie', flag: '🇨🇴', dialCode: '+57', placeholder: '312 1234567' },
  { code: 'PE', name: 'Pérou', flag: '🇵🇪', dialCode: '+51', placeholder: '987 654 321' },
  { code: 'UY', name: 'Uruguay', flag: '🇺🇾', dialCode: '+598', placeholder: '091 123 456' },
];

interface PhoneInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  disabled?: boolean;
  defaultCountry?: string;
}

const PhoneInput = ({ 
  value, 
  onChange, 
  placeholder, 
  label, 
  error, 
  disabled = false,
  defaultCountry = 'MG' 
}: PhoneInputProps) => {
  const [selectedCountry, setSelectedCountry] = useState(
    countries.find(c => c.code === defaultCountry) || countries[0]
  );
  const [phoneNumber, setPhoneNumber] = useState('');

  // Parse existing phone number
  React.useEffect(() => {
    if (value) {
      // Try to find country by dial code
      const country = countries.find(c => value.startsWith(c.dialCode));
      if (country) {
        setSelectedCountry(country);
        setPhoneNumber(value.replace(country.dialCode, '').trim());
      } else {
        setPhoneNumber(value);
      }
    }
  }, [value]);

  const handleCountryChange = (countryCode: string) => {
    const country = countries.find(c => c.code === countryCode);
    if (country) {
      setSelectedCountry(country);
      const fullNumber = phoneNumber ? `${country.dialCode} ${phoneNumber}` : '';
      onChange(fullNumber);
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newPhone = e.target.value;
    setPhoneNumber(newPhone);
    const fullNumber = newPhone ? `${selectedCountry.dialCode} ${newPhone}` : '';
    onChange(fullNumber);
  };

  return (
    <div className="space-y-2">
      {label && (
        <FormLabel className="flex items-center gap-2 text-[10px] font-mono tracking-[0.15em] uppercase text-muted-foreground">
          <Phone className="w-3 h-3" /> {label}
        </FormLabel>
      )}
      <div className="flex gap-2">
        <Select 
          value={selectedCountry.code} 
          onValueChange={handleCountryChange}
          disabled={disabled}
        >
          <SelectTrigger className="w-40">
            <SelectValue>
              <div className="flex items-center gap-2">
                <span className="text-lg">{selectedCountry.flag}</span>
                <span className="text-sm">{selectedCountry.dialCode}</span>
              </div>
            </SelectValue>
          </SelectTrigger>
          <SelectContent className="max-h-60">
            {countries.map((country) => (
              <SelectItem key={country.code} value={country.code}>
                <div className="flex items-center gap-2">
                  <span className="text-lg">{country.flag}</span>
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">{country.name}</span>
                    <span className="text-xs text-muted-foreground">{country.dialCode}</span>
                  </div>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        
        <Input
          type="tel"
          value={phoneNumber}
          onChange={handlePhoneChange}
          placeholder={placeholder || selectedCountry.placeholder}
          className="flex-1"
          disabled={disabled}
        />
      </div>
      {error && (
        <FormMessage className="text-xs text-destructive">
          {error}
        </FormMessage>
      )}
      <div className="text-xs text-muted-foreground">
        {selectedCountry.name} • {selectedCountry.dialCode}
      </div>
    </div>
  );
};

export default PhoneInput;
