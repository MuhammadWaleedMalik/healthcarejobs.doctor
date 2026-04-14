'use client';

import { useState } from 'react';
import { Search, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';

export default function HeroSection() {
  const [profession, setProfession] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [location, setLocation] = useState('');

  return (
    <section className="bg-gradient-to-b from-blue-50 to-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 text-center lg:text-left">
              Top Healthcare Jobs Added Every Day
            </h1>

            <div className="bg-white rounded-lg shadow-lg p-6 space-y-4">
              <Select value={profession} onValueChange={setProfession}>
                <SelectTrigger className="w-full h-12">
                  <SelectValue placeholder="Select Profession" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="physician">Physician</SelectItem>
                  <SelectItem value="nurse">Nurse Practitioner</SelectItem>
                  <SelectItem value="physician-assistant">Physician Assistant</SelectItem>
                  <SelectItem value="allied-health">Allied Health</SelectItem>
                  <SelectItem value="nursing">Nursing</SelectItem>
                </SelectContent>
              </Select>

              <Select value={specialty} onValueChange={setSpecialty}>
                <SelectTrigger className="w-full h-12">
                  <SelectValue placeholder="Select Specialty" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cardiology">Cardiology</SelectItem>
                  <SelectItem value="dermatology">Dermatology</SelectItem>
                  <SelectItem value="family-medicine">Family Medicine</SelectItem>
                  <SelectItem value="orthopedic">Orthopedic Surgery</SelectItem>
                  <SelectItem value="urology">Urology</SelectItem>
                </SelectContent>
              </Select>

              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="City, State or Zip Code"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="pl-10 h-12"
                />
              </div>

              <div className="flex gap-3">
                <Button className="flex-1 h-12 bg-orange-600 hover:bg-orange-700 text-white font-semibold">
                  Find Jobs
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 h-12 border-teal-600 text-teal-600 hover:bg-teal-50 font-semibold"
                >
                  <Search className="w-4 h-4 mr-2" />
                  Search With Map
                </Button>
              </div>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="relative">
              <div className="flex justify-center items-end space-x-2">
                <div className="flex flex-col items-center">
                  <div className="w-24 h-32 bg-teal-400 rounded-t-full flex items-end justify-center pb-2">
                    <div className="w-16 h-20 bg-white rounded-t-lg"></div>
                  </div>
                  <div className="w-24 h-24 bg-teal-400"></div>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-24 h-36 bg-blue-300 rounded-t-full flex items-end justify-center pb-2">
                    <div className="w-16 h-24 bg-white rounded-t-lg"></div>
                  </div>
                  <div className="w-24 h-20 bg-blue-300"></div>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-24 h-32 bg-teal-500 rounded-t-full flex items-end justify-center pb-2">
                    <div className="w-16 h-20 bg-white rounded-t-lg"></div>
                  </div>
                  <div className="w-24 h-24 bg-teal-500"></div>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-24 h-36 bg-cyan-400 rounded-t-full flex items-end justify-center pb-2">
                    <div className="w-16 h-24 bg-white rounded-t-lg"></div>
                  </div>
                  <div className="w-24 h-20 bg-cyan-400"></div>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-24 h-32 bg-orange-400 rounded-t-full flex items-end justify-center pb-2">
                    <div className="w-16 h-20 bg-white rounded-t-lg"></div>
                  </div>
                  <div className="w-24 h-24 bg-orange-400"></div>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-24 h-36 bg-yellow-400 rounded-t-full flex items-end justify-center pb-2">
                    <div className="w-16 h-24 bg-white rounded-t-lg"></div>
                  </div>
                  <div className="w-24 h-20 bg-yellow-400"></div>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-24 h-32 bg-teal-400 rounded-t-full flex items-end justify-center pb-2">
                    <div className="w-16 h-20 bg-white rounded-t-lg"></div>
                  </div>
                  <div className="w-24 h-24 bg-teal-400"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
