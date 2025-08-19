"use client";

import {
  CalendarOutlined,
  EyeOutlined,
  SearchOutlined,
  UserOutlined,
} from "@ant-design/icons";
import {
  Button,
  Card,
  Col,
  Empty,
  Input,
  Row,
  Spin,
  Tag,
  Typography,
} from "antd";
import { useEffect, useState } from "react";

const { Title, Paragraph, Text } = Typography;
const { Search } = Input;

// Simple date formatting function to replace dayjs
const formatDate = (date) => {
  const d = new Date(date);
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const month = months[d.getMonth()];
  const day = String(d.getDate()).padStart(2, "0");
  const year = d.getFullYear();
  return `${month} ${day}, ${year}`;
};

const NewsPage = ({ articles = [] }) => {
  const [filteredArticles, setFilteredArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    let filtered = articles || [];

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (article) =>
          article.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          article.content?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          article.excerpt?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredArticles(filtered);
  }, [articles, searchTerm]);

  // Default articles if none provided
  const defaultArticles = [
    {
      id: 1,
      title: "New Telehealth Services Available",
      excerpt:
        "We are excited to announce the launch of our new telehealth platform, allowing patients to consult with doctors remotely.",
      content:
        "Our new telehealth services provide convenient access to healthcare from the comfort of your home...",
      author: "Dr. Sarah Johnson",
      publishedAt: new Date("2024-01-15"),
      category: "Service Update",
      tags: ["telehealth", "digital health", "convenience"],
      featured: true,
    },
    {
      id: 2,
      title: "Winter Flu Vaccination Campaign",
      excerpt:
        "Annual flu vaccinations are now available. Book your appointment to protect yourself and your family this winter.",
      content:
        "As we approach the winter season, it is important to get your annual flu vaccination...",
      author: "Healthcare Plus Team",
      publishedAt: new Date("2024-01-10"),
      category: "Health Alert",
      tags: ["vaccination", "prevention", "winter health"],
      featured: false,
    },
    {
      id: 3,
      title: "Mental Health Awareness Week",
      excerpt:
        "Join us in promoting mental health awareness. Learn about our mental health services and support resources.",
      content:
        "Mental health is just as important as physical health. This awareness week, we want to highlight...",
      author: "Dr. Michael Chen",
      publishedAt: new Date("2024-01-08"),
      category: "Health Education",
      tags: ["mental health", "awareness", "wellbeing"],
      featured: false,
    },
    {
      id: 4,
      title: "New Diagnostic Equipment Installation",
      excerpt:
        "We have installed state-of-the-art diagnostic equipment to provide better and faster test results for our patients.",
      content:
        "We are pleased to announce the installation of new diagnostic equipment that will enhance our ability to provide accurate and timely test results...",
      author: "Healthcare Plus Team",
      publishedAt: new Date("2024-01-05"),
      category: "Facility Update",
      tags: ["equipment", "diagnostics", "improvement"],
      featured: true,
    },
  ];

  const displayArticles =
    articles.length > 0
      ? filteredArticles
      : defaultArticles.filter((article) => {
          if (
            searchTerm &&
            !article.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
            !article.content.toLowerCase().includes(searchTerm.toLowerCase()) &&
            !article.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
          )
            return false;
          return true;
        });

  const featuredArticles = displayArticles.filter(
    (article) => article.featured
  );
  const regularArticles = displayArticles.filter(
    (article) => !article.featured
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spin size="large" tip="Loading news..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <Title level={1}>Healthcare News & Updates</Title>
            <Paragraph className="text-lg text-gray-600 max-w-2xl mx-auto">
              Stay informed with the latest news, health tips, and updates from
              Healthcare Plus.
            </Paragraph>
          </div>

          {/* Search */}
          <Row justify="center" className="mb-8">
            <Col xs={24} md={12}>
              <Search
                placeholder="Search articles..."
                prefix={<SearchOutlined />}
                size="large"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                allowClear
              />
            </Col>
          </Row>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        {displayArticles.length === 0 ? (
          <Empty
            description="No articles found"
            image={Empty.PRESENTED_IMAGE_SIMPLE}
          />
        ) : (
          <>
            {/* Featured Articles */}
            {featuredArticles.length > 0 && (
              <section className="mb-12">
                <Title level={2} className="mb-6">
                  Featured Articles
                </Title>
                <Row gutter={[24, 24]}>
                  {featuredArticles.map((article) => (
                    <Col xs={24} lg={12} key={article.id}>
                      <Card
                        className="h-full healthcare-card-hover"
                        style={{ padding: "1.5rem" }}
                        actions={[
                          <Button
                            key="read"
                            type="link"
                            icon={<EyeOutlined />}
                            className="text-blue-600"
                          >
                            Read More
                          </Button>,
                        ]}
                      >
                        <div className="mb-3">
                          <Tag color="blue">{article.category}</Tag>
                          <Tag color="gold">Featured</Tag>
                        </div>
                        <Title level={3} className="!mb-3">
                          {article.title}
                        </Title>
                        <Paragraph className="text-gray-600 mb-4">
                          {article.excerpt}
                        </Paragraph>
                        <div className="flex items-center justify-between text-sm text-gray-500">
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center">
                              <UserOutlined className="mr-1" />
                              {article.author}
                            </div>
                            <div className="flex items-center">
                              <CalendarOutlined className="mr-1" />
                              {formatDate(article.publishedAt)}
                            </div>
                          </div>
                        </div>
                        {article.tags && (
                          <div className="mt-3 pt-3 border-t">
                            {article.tags.map((tag, index) => (
                              <Tag key={index} className="mb-1">
                                {tag}
                              </Tag>
                            ))}
                          </div>
                        )}
                      </Card>
                    </Col>
                  ))}
                </Row>
              </section>
            )}

            {/* Regular Articles */}
            {regularArticles.length > 0 && (
              <section>
                <Title level={2} className="mb-6">
                  Latest News
                </Title>
                <Row gutter={[24, 24]}>
                  {regularArticles.map((article) => (
                    <Col xs={24} md={12} lg={8} key={article.id}>
                      <Card
                        className="h-full healthcare-card-hover"
                        style={{ padding: "1.5rem" }}
                        actions={[
                          <Button
                            key="read"
                            type="link"
                            icon={<EyeOutlined />}
                            className="text-blue-600"
                          >
                            Read More
                          </Button>,
                        ]}
                      >
                        <div className="mb-3">
                          <Tag color="blue">{article.category}</Tag>
                        </div>
                        <Title level={4} className="!mb-3">
                          {article.title}
                        </Title>
                        <Paragraph className="text-gray-600 mb-4">
                          {article.excerpt}
                        </Paragraph>
                        <div className="flex items-center justify-between text-sm text-gray-500">
                          <div className="flex items-center">
                            <UserOutlined className="mr-1" />
                            <Text className="text-xs">{article.author}</Text>
                          </div>
                          <div className="flex items-center">
                            <CalendarOutlined className="mr-1" />
                            <Text className="text-xs">
                              {formatDate(article.publishedAt)}
                            </Text>
                          </div>
                        </div>
                        {article.tags && (
                          <div className="mt-3 pt-3 border-t">
                            {article.tags.slice(0, 3).map((tag, index) => (
                              <Tag key={index} size="small" className="mb-1">
                                {tag}
                              </Tag>
                            ))}
                          </div>
                        )}
                      </Card>
                    </Col>
                  ))}
                </Row>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default NewsPage;
