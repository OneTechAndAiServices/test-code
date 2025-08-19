"use client";

import {
  CalendarOutlined,
  ClockCircleOutlined,
  MedicineBoxOutlined,
  PhoneOutlined,
  SafetyOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import { Button, Card, Col, Row, Space, Typography } from "antd";

const { Title, Paragraph } = Typography;

const HomePage = () => {
  const services = [
    {
      icon: <MedicineBoxOutlined className="text-4xl text-blue-600" />,
      title: "General Practice",
      description:
        "Comprehensive healthcare services for patients of all ages.",
    },
    {
      icon: <CalendarOutlined className="text-4xl text-green-600" />,
      title: "Online Appointments",
      description:
        "Book appointments online 24/7 with our easy booking system.",
    },
    {
      icon: <TeamOutlined className="text-4xl text-purple-600" />,
      title: "Specialist Care",
      description: "Access to specialist consultations and referral services.",
    },
  ];

  const features = [
    {
      icon: <ClockCircleOutlined className="text-2xl text-blue-600" />,
      title: "24/7 Online Booking",
      description: "Schedule appointments anytime, anywhere",
    },
    {
      icon: <PhoneOutlined className="text-2xl text-green-600" />,
      title: "Telehealth Services",
      description: "Virtual consultations from home",
    },
    {
      icon: <SafetyOutlined className="text-2xl text-red-600" />,
      title: "Emergency Care",
      description: "Urgent care when you need it most",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="healthcare-banner-gradient text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <Title level={1} className="!text-white !mb-6">
            Welcome to Healthcare Plus
          </Title>
          <Paragraph className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Your trusted partner in healthcare. Providing comprehensive medical
            services with modern technology and compassionate care.
          </Paragraph>
          <Space size="large">
            <Button
              type="primary"
              size="large"
              className="bg-white text-blue-600 border-white hover:bg-blue-50"
            >
              Book Appointment
            </Button>
            <Button
              type="default"
              size="large"
              className="border-white text-white hover:bg-white hover:text-blue-600"
            >
              Learn More
            </Button>
          </Space>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Title level={2}>Our Services</Title>
            <Paragraph className="text-lg text-gray-600 max-w-2xl mx-auto">
              We offer a comprehensive range of healthcare services to meet all
              your medical needs.
            </Paragraph>
          </div>

          <Row gutter={[32, 32]}>
            {services.map((service, index) => (
              <Col xs={24} md={8} key={index}>
                <Card
                  className="h-full text-center healthcare-card-hover"
                  style={{ padding: "2rem" }}
                >
                  <div className="mb-4">{service.icon}</div>
                  <Title level={4}>{service.title}</Title>
                  <Paragraph className="text-gray-600">
                    {service.description}
                  </Paragraph>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Title level={2}>Why Choose Healthcare Plus?</Title>
            <Paragraph className="text-lg text-gray-600">
              Experience modern healthcare with our innovative features.
            </Paragraph>
          </div>

          <Row gutter={[32, 32]}>
            {features.map((feature, index) => (
              <Col xs={24} md={8} key={index}>
                <div className="text-center">
                  <div className="mb-4">{feature.icon}</div>
                  <Title level={4}>{feature.title}</Title>
                  <Paragraph className="text-gray-600">
                    {feature.description}
                  </Paragraph>
                </div>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-blue-50">
        <div className="container mx-auto px-4 text-center">
          <Title level={2}>Get in Touch</Title>
          <Paragraph className="text-lg text-gray-600 mb-8">
            Ready to experience better healthcare? Contact us today.
          </Paragraph>
          <Space size="large" wrap>
            <Button type="primary" size="large" icon={<PhoneOutlined />}>
              Call Us: 0203 123 4567
            </Button>
            <Button type="default" size="large">
              Contact Form
            </Button>
          </Space>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
