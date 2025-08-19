"use client";

import {
  HeartOutlined,
  MedicineBoxOutlined,
  SafetyOutlined,
  StarOutlined,
  TeamOutlined,
  TrophyOutlined,
} from "@ant-design/icons";
import { Avatar, Card, Col, Row, Timeline, Typography } from "antd";

const { Title, Paragraph } = Typography;

const AboutPage = () => {
  const values = [
    {
      icon: <HeartOutlined className="text-3xl text-red-500" />,
      title: "Compassionate Care",
      description:
        "We treat every patient with empathy, respect, and dignity, ensuring they feel heard and cared for.",
    },
    {
      icon: <SafetyOutlined className="text-3xl text-blue-600" />,
      title: "Patient Safety",
      description:
        "Safety is our top priority. We maintain the highest standards of medical practice and patient care.",
    },
    {
      icon: <StarOutlined className="text-3xl text-yellow-500" />,
      title: "Excellence",
      description:
        "We strive for excellence in everything we do, continuously improving our services and facilities.",
    },
    {
      icon: <TeamOutlined className="text-3xl text-green-600" />,
      title: "Teamwork",
      description:
        "Our multidisciplinary team works together to provide comprehensive and coordinated care.",
    },
  ];

  const team = [
    {
      name: "Dr. Sarah Johnson",
      role: "Lead GP & Practice Manager",
      qualifications: "MBChB, MRCGP",
      experience: "15+ years",
      specialties: ["Family Medicine", "Preventive Care", "Women's Health"],
    },
    {
      name: "Dr. Michael Chen",
      role: "General Practitioner",
      qualifications: "MBBS, MRCGP",
      experience: "12+ years",
      specialties: [
        "Mental Health",
        "Chronic Disease Management",
        "Geriatric Care",
      ],
    },
    {
      name: "Dr. Emily Rodriguez",
      role: "General Practitioner",
      qualifications: "MD, MRCGP",
      experience: "10+ years",
      specialties: ["Pediatrics", "Dermatology", "Travel Medicine"],
    },
  ];

  const milestones = [
    {
      year: "2020",
      title: "Practice Established",
      description:
        "Healthcare Plus opened its doors with a mission to provide accessible, quality healthcare.",
    },
    {
      year: "2021",
      title: "Expanded Services",
      description:
        "Added specialist consultations and diagnostic services to better serve our community.",
    },
    {
      year: "2022",
      title: "Digital Innovation",
      description:
        "Launched online booking system and telehealth services for patient convenience.",
    },
    {
      year: "2023",
      title: "Excellence Recognition",
      description:
        "Received outstanding CQC rating and local healthcare excellence award.",
    },
    {
      year: "2024",
      title: "Continued Growth",
      description:
        "Expanding facilities and services to meet growing community healthcare needs.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <Title level={1} className="!text-white !mb-6">
            About Healthcare Plus
          </Title>
          <Paragraph className="text-xl text-blue-100 max-w-3xl mx-auto">
            We are a modern GP practice committed to providing exceptional
            healthcare services to our community. Our experienced team combines
            traditional medical expertise with innovative approaches to ensure
            the best possible care for our patients.
          </Paragraph>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <Row gutter={[48, 48]}>
            <Col xs={24} md={12}>
              <div className="text-center md:text-left">
                <MedicineBoxOutlined className="text-5xl text-blue-600 mb-4" />
                <Title level={2}>Our Mission</Title>
                <Paragraph className="text-lg text-gray-600">
                  To provide accessible, comprehensive, and compassionate
                  healthcare services that promote the health and wellbeing of
                  our community. We believe in treating the whole person, not
                  just the condition.
                </Paragraph>
              </div>
            </Col>
            <Col xs={24} md={12}>
              <div className="text-center md:text-left">
                <TrophyOutlined className="text-5xl text-yellow-500 mb-4" />
                <Title level={2}>Our Vision</Title>
                <Paragraph className="text-lg text-gray-600">
                  To be the leading healthcare provider in our community,
                  recognized for clinical excellence, innovation, and
                  patient-centered care. We envision a healthier future for all
                  our patients.
                </Paragraph>
              </div>
            </Col>
          </Row>
        </div>
      </section>

      {/* Values */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Title level={2}>Our Values</Title>
            <Paragraph className="text-lg text-gray-600">
              The principles that guide everything we do
            </Paragraph>
          </div>

          <Row gutter={[32, 32]}>
            {values.map((value, index) => (
              <Col xs={24} md={12} lg={6} key={index}>
                <Card
                  className="h-full text-center healthcare-card-hover"
                  style={{ padding: "2rem" }}
                >
                  <div className="mb-4">{value.icon}</div>
                  <Title level={4}>{value.title}</Title>
                  <Paragraph className="text-gray-600">
                    {value.description}
                  </Paragraph>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Title level={2}>Meet Our Team</Title>
            <Paragraph className="text-lg text-gray-600">
              Experienced healthcare professionals dedicated to your wellbeing
            </Paragraph>
          </div>

          <Row gutter={[32, 32]}>
            {team.map((member, index) => (
              <Col xs={24} md={8} key={index}>
                <Card
                  className="h-full healthcare-card-hover"
                  style={{ padding: "1.5rem" }}
                >
                  <div className="text-center mb-4">
                    <Avatar
                      size={80}
                      icon={<TeamOutlined />}
                      className="mb-3"
                    />
                    <Title level={4} className="!mb-1">
                      {member.name}
                    </Title>
                    <Paragraph className="text-blue-600 font-medium !mb-2">
                      {member.role}
                    </Paragraph>
                    <Paragraph className="text-sm text-gray-500 !mb-0">
                      {member.qualifications} • {member.experience}
                    </Paragraph>
                  </div>
                  <div>
                    <Paragraph className="font-medium mb-2">
                      Specialties:
                    </Paragraph>
                    <div className="flex flex-wrap gap-1">
                      {member.specialties.map((specialty, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Title level={2}>Our Journey</Title>
            <Paragraph className="text-lg text-gray-600">
              Key milestones in our commitment to healthcare excellence
            </Paragraph>
          </div>

          <Row justify="center">
            <Col xs={24} lg={16}>
              <Timeline
                mode="left"
                items={milestones.map((milestone, index) => ({
                  key: index,
                  label: (
                    <div className="font-bold text-blue-600 text-lg">
                      {milestone.year}
                    </div>
                  ),
                  children: (
                    <div>
                      <Title level={4} className="!mb-2">
                        {milestone.title}
                      </Title>
                      <Paragraph className="text-gray-600">
                        {milestone.description}
                      </Paragraph>
                    </div>
                  ),
                }))}
              />
            </Col>
          </Row>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
