import { useNavigate, useFetcher, useOutletContext } from "react-router";
import { useEffect, useState } from "react";
import {
  Page,
  Layout,
  Card,
  Text,
  BlockStack,
  InlineGrid,
  Banner,
  Icon,
  Button,
  Box,
  Modal,
  InlineStack,
  Badge,
} from "@shopify/polaris";
import {
  DiscountIcon,
  DeleteIcon,
  DatabaseIcon,
  QuestionCircleIcon,
  ClockIcon,
  CreditCardIcon,
} from "@shopify/polaris-icons";
type AppOutletContext = {
  planData: any;
};

export default function HomePage() {
  const navigate = useNavigate();
  const fetcher = useFetcher();
  const { planData } = useOutletContext<AppOutletContext>();

  let remainingDays;
  if (planData?.plan === "ADVANCED") {
    remainingDays = getRemainingDaysCalendar(new Date(planData?.time));
  } else {
    remainingDays = getRemainingDaysCalendar(
      new Date(planData?.limits?.firstUsedAt),
    );
  }

  const modules = [
    {
      title: "Add Tags",
      desc: "Quickly append multiple tags to products, customers, blogposts, or orders using a simple CSV identifier list.",
      route: "/app/add-tags",
      icon: DiscountIcon,
      action: "Add Tags",
      tone: "success",
    },
    {
      title: "Remove Tags",
      desc: "Search for tags by condition and remove them from your entire store or specific items via CSV upload.",
      route: "/app/remove-tags",
      icon: DeleteIcon,
      action: "Remove Tags",
      tone: "critical",
    },
    {
      title: "Metafield Manager",
      desc: "Manage metafield definitions and values. Clear data globally or perform bulk updates using CSV files.",
      route: "/app/metafield-manage",
      icon: DatabaseIcon,
      action: "Manage Metafields",
      tone: "highlight",
    },
  ];

  const [active, setActive] = useState(false);
  const handleClose = () => {
    setActive(false);
    fetcher.load("/api/closePopup/subscription");
  };

  useEffect(() => {
    fetcher.load("/api/checkPopup/subscription");
  }, []);

  useEffect(() => {
    if (fetcher.data && (fetcher.data as any).showPopup) {
      setActive(true);
    }
  }, [fetcher.data]);

  return (
    <Page
      title="Tag Metafield Manager"
      subtitle="The all-in-one toolkit for bulk store data manipulation."
      secondaryActions={[
        {
          content: "History",
          icon: ClockIcon,
          onAction: () => navigate("/app/history"),
        },
        {
          content: "FAQ",
          icon: QuestionCircleIcon,
          onAction: () => navigate("/app/faq"),
        },
      ]}
    >
      <BlockStack gap="500">
        {/* Modal for updates */}
        <Modal
          open={active}
          onClose={handleClose}
          title=""
          primaryAction={{
            content: "Close",
            onAction: handleClose,
          }}
        >
          <Modal.Section>
            <BlockStack gap="300" align="center">
              {/* Celebration Emoji */}
              <Text as="span" variant="heading2xl">
                🎉
              </Text>

              <Text variant="headingMd" as="h2" textAlign="center">
                Plan Upgraded
              </Text>

              <Text variant="bodyMd" tone="subdued" textAlign="center">
                Your subscription has been successfully updated.
              </Text>
            </BlockStack>
          </Modal.Section>
        </Modal>

        {/* HIGH VISIBILITY SUBSCRIPTION SECTION */}
        <Card padding="400">
          <InlineStack align="space-between" blockAlign="center">
            {/* Left: Plan Info */}
            <BlockStack gap="100">
              <InlineStack gap="200" align="start" blockAlign="center">
                <Text variant="headingMd" as="h2">
                  Current Subscription
                </Text>
                <Badge tone="attention">{planData?.plan}</Badge>
              </InlineStack>
              <Text tone="subdued" as="p">
                Your plan controls how many actions you can perform.
              </Text>
            </BlockStack>

            {/* Right: Icon + Time and Button */}
            <InlineStack gap="600" blockAlign="center">
              {remainingDays !== undefined && (
                <Box
                  paddingInlineEnd="400"
                  borderInlineEndWidth={
                    planData?.plan !== "ADVANCED" ? "025" : "0"
                  }
                  borderColor="border-subdued"
                >
                  <InlineStack gap="300" blockAlign="center">
                    <Box
                      padding="200"
                      background={
                        remainingDays <= 5
                          ? "bg-surface-critical-subdued"
                          : "bg-surface-secondary"
                      }
                      borderRadius="200"
                    >
                      <Icon
                        source={ClockIcon}
                        tone={remainingDays <= 5 ? "critical" : "base"}
                      />
                    </Box>
                    <BlockStack gap="100">
                      <Text
                        variant="headingLg"
                        as="p"
                        fontWeight="bold"
                        tone={remainingDays <= 5 ? "critical" : "default"}
                      >
                        {remainingDays} {remainingDays === 1 ? "Day" : "Days"}
                      </Text>
                      <Text
                        variant="bodyXs"
                        tone="subdued"
                        fontWeight="medium"
                        as={"dd"}
                      >
                        REMAINING
                      </Text>
                    </BlockStack>
                  </InlineStack>
                </Box>
              )}
              {planData?.plan !== "ADVANCED" && (
                <Button
                  variant="primary"
                  icon={CreditCardIcon}
                  onClick={() => navigate("/app/billing/subscribe")}
                >
                  Manage Subscription
                </Button>
              )}
            </InlineStack>
          </InlineStack>
        </Card>

        {/* MODULE GRID */}
        <Layout>
          <Layout.Section>
            <InlineGrid columns={{ xs: 1, md: 3 }} gap="400">
              {modules.map((module, index) => (
                <Card key={index} roundedAbove="sm">
                  <BlockStack gap="400">
                    <Box
                      background="bg-surface-secondary"
                      padding="300"
                      borderRadius="200"
                      width="40px"
                    >
                      <Icon source={module.icon} tone={module.tone as any} />
                    </Box>

                    <BlockStack gap="200">
                      <Text as="h2" variant="headingMd">
                        {module.title}
                      </Text>
                      <Box minHeight="64px">
                        <Text as="p" variant="bodyMd" tone="subdued">
                          {module.desc}
                        </Text>
                      </Box>
                    </BlockStack>

                    <Button
                      onClick={() => navigate(module.route)}
                      variant="primary"
                      fullWidth
                    >
                      {module.action}
                    </Button>
                  </BlockStack>
                </Card>
              ))}
            </InlineGrid>
          </Layout.Section>

          {/* LOWER BANNER */}
          <Layout.Section>
            <Banner
              title="Export your store data"
              tone="info"
              action={{
                content: "Export Data",
                onAction: () => navigate("/app/export-data"),
              }}
            >
              <p>
                Export your store data as CSV to review and prepare changes
                before running any operation.
              </p>
            </Banner>
          </Layout.Section>
        </Layout>
      </BlockStack>
    </Page>
  );
}

export function getRemainingDaysCalendar(
  startDate: Date,
  totalDays = 30,
): number {
  const start = new Date(startDate);
  start.setHours(0, 0, 0, 0);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const elapsedMs = today.getTime() - start.getTime();
  const elapsedDays = Math.floor(elapsedMs / (1000 * 60 * 60 * 24));

  const remaining = totalDays - elapsedDays;

  return Math.max(0, remaining);
}
