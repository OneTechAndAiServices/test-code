import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import {
  GraduationCap,
  Award,
  Clock,
  Users,
  Heart,
  Shield,
  Star,
  MapPin,
  Calendar
} from 'lucide-react';

interface AboutPageProps {
  doctors: any[];
}

export function AboutPage({ doctors }: AboutPageProps) {
  const values = [
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Compassionate Care",
      description: "We treat every patient with empathy, respect, and genuine concern for their wellbeing."
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Excellence in Medicine",
      description: "We maintain the highest standards of medical practice and continuously improve our services."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Patient-Centered Approach",
      description: "Your health journey is unique, and we tailor our care to meet your individual needs."
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Accessible Healthcare",
      description: "We strive to make quality healthcare accessible and convenient for all our patients."
    }
  ];

  const achievements = [
    { icon: <Award className="w-8 h-8" />, title: "Outstanding Patient Care Award 2023", organization: "NHS Excellence" },
    { icon: <Star className="w-8 h-8" />, title: "4.9/5 Star Patient Rating", organization: "Patient Review Board" },
    { icon: <Shield className="w-8 h-8" />, title: "Quality Practice Certification", organization: "Medical Quality Assurance" },
    { icon: <GraduationCap className="w-8 h-8" />, title: "Certified Training Practice", organization: "Royal College of GPs" }
  ];

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-primary mb-4">About HealthCare Plus</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            For over 15 years, HealthCare Plus has been serving our community with dedicated, 
            compassionate medical care. We're committed to providing the highest quality healthcare 
            in a warm and welcoming environment.
          </p>
        </div>

        {/* Practice Story */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-3xl font-bold text-primary mb-6">Our Story</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Founded in 2009, HealthCare Plus began with a simple mission: to provide exceptional 
                medical care that puts patients first. What started as a small family practice has 
                grown into a comprehensive healthcare center serving over 5,000 patients.
              </p>
              <p>
                Our practice is built on the foundation of trust, expertise, and genuine care for our 
                community. We believe that healthcare should be personal, accessible, and focused on 
                your unique needs and goals.
              </p>
              <p>
                Today, we continue to evolve and expand our services while maintaining the personal 
                touch and community connection that has always defined our practice.
              </p>
            </div>
            <div className="mt-6 flex gap-4">
              <Button>
                <Calendar className="w-4 h-4 mr-2" />
                Book Appointment
              </Button>
              <Button variant="outline">
                <MapPin className="w-4 h-4 mr-2" />
                Visit Us
              </Button>
            </div>
          </div>
          <div className="relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?auto=format&fit=crop&w=600&q=80"
              alt="Healthcare facility"
              className="w-full h-[400px] object-cover rounded-2xl shadow-xl"
            />
            <Card className="absolute -bottom-6 -left-6 p-4 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="text-3xl font-bold text-primary">15+</div>
                <div>
                  <p className="font-medium">Years of Service</p>
                  <p className="text-sm text-muted-foreground">Trusted by thousands</p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Our Values */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">Our Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              These core values guide everything we do and shape the way we care for our patients
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  {value.icon}
                </div>
                <h3 className="font-semibold mb-3">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Meet Our Doctors */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">Meet Our Medical Team</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our experienced doctors are committed to providing you with the best possible care
            </p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            {doctors.map((doctor, index) => {
              // Transform admin doctor data to display format
              const displayDoctor = {
                name: doctor.name,
                title: doctor.title,
                image: doctor.profileImage || 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&q=80',
                qualifications: doctor.qualifications || [],
                specializations: doctor.specializations || [],
                experience: doctor.experience || '',
                description: doctor.bio || `${doctor.name} is a dedicated medical professional committed to providing excellent patient care.`,
                languages: doctor.languages || ['English']
              };
              
              return (
                <Card key={index} className="overflow-hidden hover:shadow-xl transition-all duration-300">
                  <div className="relative">
                    <ImageWithFallback
                      src={displayDoctor.image}
                      alt={displayDoctor.name}
                      className="w-full h-64 object-cover"
                    />
                    <Badge className="absolute top-4 left-4 bg-white/90 text-primary">
                      {displayDoctor.experience}
                    </Badge>
                  </div>
                  <CardHeader>
                    <CardTitle>{displayDoctor.name}</CardTitle>
                    <CardDescription className="text-base">{displayDoctor.title}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <p className="text-sm text-muted-foreground">{displayDoctor.description}</p>
                      
                      {displayDoctor.qualifications.length > 0 && (
                        <div>
                          <h4 className="font-medium mb-2">Qualifications:</h4>
                          <div className="flex flex-wrap gap-1">
                            {displayDoctor.qualifications.map((qual, i) => (
                              <Badge key={i} variant="secondary" className="text-xs">{qual}</Badge>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {displayDoctor.specializations.length > 0 && (
                        <div>
                          <h4 className="font-medium mb-2">Specializations:</h4>
                          <div className="flex flex-wrap gap-1">
                            {displayDoctor.specializations.map((spec, i) => (
                              <Badge key={i} variant="outline" className="text-xs">{spec}</Badge>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {displayDoctor.languages.length > 0 && (
                        <div>
                          <h4 className="font-medium mb-2">Languages:</h4>
                          <p className="text-sm text-muted-foreground">{displayDoctor.languages.join(", ")}</p>
                        </div>
                      )}
                      
                      <Button className="w-full">
                        <Calendar className="w-4 h-4 mr-2" />
                        Book with {displayDoctor.name.split(' ')[1] || displayDoctor.name}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Achievements */}
        <section className="mb-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">Our Achievements</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Recognition for our commitment to exceptional healthcare and patient satisfaction
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <Card key={index} className="text-center p-6">
                <div className="w-16 h-16 bg-yellow-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  {achievement.icon}
                </div>
                <h3 className="font-semibold mb-2">{achievement.title}</h3>
                <p className="text-sm text-muted-foreground">{achievement.organization}</p>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}