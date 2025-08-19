"use client";

import {
  FilterOutlined,
  MedicineBoxOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { Card, Col, Empty, Input, Row, Select, Spin, Typography } from "antd";
import { useEffect, useState } from "react";

const { Title, Paragraph } = Typography;
const { Search } = Input;

const ServicesPage = ({ services = [] }) => {
  const [filteredServices, setFilteredServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    let filtered = services || [];

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter(
        (service) =>
          service.category?.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (service) =>
          service.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          service.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredServices(filtered);
  }, [services, searchTerm, selectedCategory]);

  const categories = [
    { value: "all", label: "All Services" },
    { value: "general", label: "General Practice" },
    { value: "specialist", label: "Specialist Care" },
    { value: "diagnostic", label: "Diagnostic Services" },
    { value: "preventive", label: "Preventive Care" },
  ];

  // Default services if none provided
  const defaultServices = [
    {
      id: 1,
      name: "General Consultation",
      description: "Comprehensive health check-ups and medical consultations",
      category: "general",
      duration: "30 minutes",
      price: "£50",
    },
    {
      id: 2,
      name: "Blood Tests",
      description: "Full blood count, cholesterol, and other diagnostic tests",
      category: "diagnostic",
      duration: "15 minutes",
      price: "£30",
    },
    {
      id: 3,
      name: "Vaccinations",
      description: "Travel vaccines, flu shots, and routine immunizations",
      category: "preventive",
      duration: "15 minutes",
      price: "£25",
    },
    {
      id: 4,
      name: "Heart Health Check",
      description:
        "ECG, blood pressure monitoring, and cardiovascular assessment",
      category: "specialist",
      duration: "45 minutes",
      price: "£80",
    },
    {
      id: 5,
      name: "Diabetes Screening",
      description: "Blood glucose testing and diabetes risk assessment",
      category: "diagnostic",
      duration: "30 minutes",
      price: "£40",
    },
    {
      id: 6,
      name: "Women's Health",
      description:
        "Cervical screening, contraception advice, and women's health checks",
      category: "specialist",
      duration: "30 minutes",
      price: "£60",
    },
  ];

  const displayServices =
    services.length > 0
      ? filteredServices
      : defaultServices.filter((service) => {
          if (
            selectedCategory !== "all" &&
            service.category !== selectedCategory
          )
            return false;
          if (
            searchTerm &&
            !service.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
            !service.description
              .toLowerCase()
              .includes(searchTerm.toLowerCase())
          )
            return false;
          return true;
        });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spin size="large" tip="Loading services..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <Title level={1}>Our Services</Title>
            <Paragraph className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive healthcare services designed to meet all your
              medical needs with professional care and modern facilities.
            </Paragraph>
          </div>

          {/* Search and Filter */}
          <Row gutter={[16, 16]} className="mb-8">
            <Col xs={24} md={16}>
              <Search
                placeholder="Search services..."
                prefix={<SearchOutlined />}
                size="large"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                allowClear
              />
            </Col>
            <Col xs={24} md={8}>
              <Select
                placeholder="Filter by category"
                size="large"
                className="w-full"
                value={selectedCategory}
                onChange={setSelectedCategory}
                suffixIcon={<FilterOutlined />}
                options={categories}
              />
            </Col>
          </Row>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {displayServices.length === 0 ? (
            <Empty
              description="No services found"
              image={Empty.PRESENTED_IMAGE_SIMPLE}
            />
          ) : (
            <Row gutter={[24, 24]}>
              {displayServices.map((service) => (
                <Col xs={24} md={12} lg={8} key={service.id}>
                  <Card
                    className="h-full healthcare-card-hover"
                    style={{ padding: "1.5rem" }}
                    actions={[
                      <div
                        key="book"
                        className="text-blue-600 hover:text-blue-800 cursor-pointer"
                      >
                        Book Appointment
                      </div>,
                    ]}
                  >
                    <div className="flex items-start space-x-4">
                      <div className="text-blue-600">
                        <MedicineBoxOutlined className="text-2xl" />
                      </div>
                      <div className="flex-1">
                        <Title level={4} className="!mb-2">
                          {service.name}
                        </Title>
                        <Paragraph className="text-gray-600 mb-4">
                          {service.description}
                        </Paragraph>
                        <div className="space-y-1 text-sm text-gray-500">
                          {service.duration && (
                            <div>Duration: {service.duration}</div>
                          )}
                          {service.price && (
                            <div className="font-semibold text-blue-600">
                              Price: {service.price}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </Card>
                </Col>
              ))}
            </Row>
          )}
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
