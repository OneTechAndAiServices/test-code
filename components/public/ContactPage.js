"use client";

import {
  ClockCircleOutlined,
  EnvironmentOutlined,
  MailOutlined,
  PhoneOutlined,
  SendOutlined,
} from "@ant-design/icons";
import {
  Button,
  Card,
  Col,
  Form,
  Input,
  Row,
  Space,
  Typography,
  message,
} from "antd";

const { Title, Paragraph, Text } = Typography;
const { TextArea } = Input;

const ContactPage = () => {
  const [form] = Form.useForm();

  const contactInfo = [
    {
      icon: <PhoneOutlined className="text-2xl text-blue-600" />,
      title: "Phone",
      details: ["Main: 0203 123 4567", "Emergency: 111"],
      description:
        "Call us during opening hours for appointments and enquiries",
    },
    {
      icon: <MailOutlined className="text-2xl text-green-600" />,
      title: "Email",
      details: [
        "info@healthcareplus.co.uk",
        "appointments@healthcareplus.co.uk",
      ],
      description: "Send us an email and we'll respond within 24 hours",
    },
    {
      icon: <EnvironmentOutlined className="text-2xl text-red-600" />,
      title: "Address",
      details: ["123 Healthcare Street", "London, SW1A 1AA"],
      description: "Easy access by public transport and parking available",
    },
    {
      icon: <ClockCircleOutlined className="text-2xl text-purple-600" />,
      title: "Opening Hours",
      details: ["Mon-Fri: 8:00 AM - 6:00 PM", "Sat: 9:00 AM - 1:00 PM"],
      description: "Extended hours available for urgent appointments",
    },
  ];

  const onFinish = async (values) => {
    try {
      // Here you would typically send the form data to your API
      console.log("Contact form submitted:", values);
      message.success(
        "Thank you for your message! We will get back to you within 24 hours."
      );
      form.resetFields();
    } catch (error) {
      message.error(
        "Failed to send message. Please try again or call us directly."
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <Title level={1} className="!text-white !mb-6">
            Contact Healthcare Plus
          </Title>
          <Paragraph className="text-xl text-blue-100 max-w-2xl mx-auto">
            Get in touch with us for appointments, enquiries, or any
            healthcare-related questions. We're here to help you with all your
            medical needs.
          </Paragraph>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Row gutter={[32, 32]}>
            {contactInfo.map((info, index) => (
              <Col xs={24} md={12} lg={6} key={index}>
                <Card
                  className="h-full text-center healthcare-card-hover"
                  style={{ padding: "2rem" }}
                >
                  <div className="mb-4">{info.icon}</div>
                  <Title level={4} className="!mb-3">
                    {info.title}
                  </Title>
                  <div className="mb-3">
                    {info.details.map((detail, idx) => (
                      <div key={idx} className="font-medium text-gray-800">
                        {detail}
                      </div>
                    ))}
                  </div>
                  <Paragraph className="text-gray-600 text-sm">
                    {info.description}
                  </Paragraph>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Contact Form and Map */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <Row gutter={[48, 48]}>
            {/* Contact Form */}
            <Col xs={24} lg={12}>
              <Card className="h-full">
                <Title level={3} className="!mb-6">
                  Send us a Message
                </Title>
                <Form
                  form={form}
                  layout="vertical"
                  onFinish={onFinish}
                  requiredMark={false}
                >
                  <Row gutter={16}>
                    <Col xs={24} md={12}>
                      <Form.Item
                        name="firstName"
                        label="First Name"
                        rules={[
                          {
                            required: true,
                            message: "Please enter your first name",
                          },
                        ]}
                      >
                        <Input placeholder="Your first name" />
                      </Form.Item>
                    </Col>
                    <Col xs={24} md={12}>
                      <Form.Item
                        name="lastName"
                        label="Last Name"
                        rules={[
                          {
                            required: true,
                            message: "Please enter your last name",
                          },
                        ]}
                      >
                        <Input placeholder="Your last name" />
                      </Form.Item>
                    </Col>
                  </Row>

                  <Form.Item
                    name="email"
                    label="Email"
                    rules={[
                      { required: true, message: "Please enter your email" },
                      {
                        type: "email",
                        message: "Please enter a valid email address",
                      },
                    ]}
                  >
                    <Input placeholder="your.email@example.com" />
                  </Form.Item>

                  <Form.Item
                    name="phone"
                    label="Phone Number"
                    rules={[
                      {
                        required: true,
                        message: "Please enter your phone number",
                      },
                    ]}
                  >
                    <Input placeholder="07123 456789" />
                  </Form.Item>

                  <Form.Item
                    name="subject"
                    label="Subject"
                    rules={[
                      { required: true, message: "Please enter a subject" },
                    ]}
                  >
                    <Input placeholder="What is your enquiry about?" />
                  </Form.Item>

                  <Form.Item
                    name="message"
                    label="Message"
                    rules={[
                      { required: true, message: "Please enter your message" },
                    ]}
                  >
                    <TextArea
                      rows={6}
                      placeholder="Please provide details about your enquiry..."
                    />
                  </Form.Item>

                  <Form.Item>
                    <Button
                      type="primary"
                      htmlType="submit"
                      size="large"
                      icon={<SendOutlined />}
                      block
                    >
                      Send Message
                    </Button>
                  </Form.Item>
                </Form>
              </Card>
            </Col>

            {/* Map and Additional Info */}
            <Col xs={24} lg={12}>
              <Card className="h-full">
                <Title level={3} className="!mb-6">
                  Find Us
                </Title>

                {/* Map Placeholder */}
                <div className="bg-gray-200 h-64 rounded-lg mb-6 flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <EnvironmentOutlined className="text-4xl mb-2" />
                    <div>Interactive Map</div>
                    <div className="text-sm">
                      123 Healthcare Street, London SW1A 1AA
                    </div>
                  </div>
                </div>

                {/* Additional Information */}
                <Space direction="vertical" size="large" className="w-full">
                  <div>
                    <Title level={5}>🚗 Parking</Title>
                    <Text className="text-gray-600">
                      Free parking available for patients. Disabled parking
                      spaces available.
                    </Text>
                  </div>

                  <div>
                    <Title level={5}>🚌 Public Transport</Title>
                    <Text className="text-gray-600">
                      5-minute walk from Healthcare Station. Bus routes 12, 34,
                      and 56 stop nearby.
                    </Text>
                  </div>

                  <div>
                    <Title level={5}>♿ Accessibility</Title>
                    <Text className="text-gray-600">
                      Fully wheelchair accessible with lift access to all
                      floors.
                    </Text>
                  </div>

                  <div>
                    <Title level={5}>🚨 Emergency</Title>
                    <Text className="text-gray-600">
                      For medical emergencies, please call 999 or visit your
                      nearest A&E department.
                    </Text>
                  </div>
                </Space>
              </Card>
            </Col>
          </Row>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-16 bg-blue-50">
        <div className="container mx-auto px-4 text-center">
          <Title level={2} className="!mb-8">
            Quick Actions
          </Title>
          <Space size="large" wrap>
            <Button
              type="primary"
              size="large"
              icon={<PhoneOutlined />}
              href="tel:02031234567"
            >
              Call Now
            </Button>
            <Button type="default" size="large" icon={<CalendarOutlined />}>
              Book Appointment
            </Button>
            <Button
              type="default"
              size="large"
              icon={<MailOutlined />}
              href="mailto:info@healthcareplus.co.uk"
            >
              Email Us
            </Button>
          </Space>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
