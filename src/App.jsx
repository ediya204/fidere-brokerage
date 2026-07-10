import { useEffect, useState } from "react";
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  Chip,
  Container,
  CssBaseline,
  Divider,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  GlobalStyles,
  IconButton,
  MenuItem,
  Paper,
  Stack,
  Step,
  StepLabel,
  Stepper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tabs,
  Tab,
  TextField,
  ThemeProvider,
  Toolbar,
  Typography,
  createTheme,
} from "@mui/material";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ArrowForwardIosRoundedIcon from "@mui/icons-material/ArrowForwardIosRounded";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import CreditCardOutlinedIcon from "@mui/icons-material/CreditCardOutlined";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LanguageOutlinedIcon from "@mui/icons-material/LanguageOutlined";
import PaidOutlinedIcon from "@mui/icons-material/PaidOutlined";
import ShowChartRoundedIcon from "@mui/icons-material/ShowChartRounded";
import UploadFileOutlinedIcon from "@mui/icons-material/UploadFileOutlined";

const materioTokens = {
  colors: {
    primary: "#2E64D9",
    primaryLight: "#5B82E2",
    primaryDark: "#244FAB",
    secondary: "#8A8D93",
    success: "#56CA00",
    warning: "#FFB400",
    info: "#16B1FF",
    error: "#FF4C51",
    bodyBg: "#F6F7F9",
    paper: "#FFFFFF",
    textPrimary: "rgba(46, 38, 61, 0.9)",
    textSecondary: "rgba(46, 38, 61, 0.7)",
    textDisabled: "rgba(46, 38, 61, 0.4)",
    divider: "rgba(46, 38, 61, 0.1)",
    surfaceTint: "rgba(46, 38, 61, 0.025)",
    surfaceHover: "rgba(46, 38, 61, 0.045)",
    primarySoft: "rgba(46, 100, 217, 0.07)",
    successSoft: "rgba(86, 202, 0, 0.12)",
    infoSoft: "rgba(22, 177, 255, 0.12)",
    errorSoft: "rgba(255, 76, 81, 0.12)",
  },
  shadows: {
    raised: "0 4px 14px rgba(46, 38, 61, 0.08)",
  },
};

const materioTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      light: materioTokens.colors.primaryLight,
      main: materioTokens.colors.primary,
      dark: materioTokens.colors.primaryDark,
      contrastText: "#fff",
    },
    secondary: {
      main: materioTokens.colors.secondary,
    },
    success: {
      main: materioTokens.colors.success,
    },
    warning: {
      main: materioTokens.colors.warning,
    },
    info: {
      main: materioTokens.colors.info,
    },
    error: {
      main: materioTokens.colors.error,
    },
    background: {
      default: materioTokens.colors.bodyBg,
      paper: materioTokens.colors.paper,
    },
    text: {
      primary: materioTokens.colors.textPrimary,
      secondary: materioTokens.colors.textSecondary,
      disabled: materioTokens.colors.textDisabled,
    },
    action: {
      hover: materioTokens.colors.surfaceHover,
      selected: materioTokens.colors.primarySoft,
      disabled: materioTokens.colors.textDisabled,
    },
    divider: materioTokens.colors.divider,
  },
  shape: {
    borderRadius: 8,
  },
  typography: {
    fontFamily:
      "'Public Sans', Inter, 'SF Pro Text', 'PingFang SC', 'Microsoft YaHei', system-ui, -apple-system, sans-serif",
    fontSize: 14,
    h3: {
      fontWeight: 700,
      fontSize: "2rem",
      lineHeight: 1.25,
      letterSpacing: 0,
    },
    h4: {
      fontWeight: 700,
      fontSize: "1.375rem",
      lineHeight: 1.3,
      letterSpacing: 0,
    },
    h5: {
      fontWeight: 600,
      fontSize: "1.125rem",
      lineHeight: 1.35,
      letterSpacing: 0,
    },
    h6: {
      fontWeight: 600,
      fontSize: "1rem",
      lineHeight: 1.35,
      letterSpacing: 0,
    },
    subtitle1: {
      fontWeight: 600,
      fontSize: "0.9375rem",
      lineHeight: 1.45,
      letterSpacing: 0,
    },
    subtitle2: {
      fontWeight: 600,
      fontSize: "0.875rem",
      lineHeight: 1.42,
      letterSpacing: 0,
    },
    body1: {
      fontSize: "0.875rem",
      lineHeight: 1.55,
      letterSpacing: 0,
    },
    body2: {
      fontSize: "0.8125rem",
      lineHeight: 1.5,
      letterSpacing: 0,
    },
    caption: {
      fontSize: "0.75rem",
      lineHeight: 1.35,
      letterSpacing: 0,
    },
    overline: {
      fontWeight: 700,
      fontSize: "0.6875rem",
      lineHeight: 1.45,
      letterSpacing: 0,
      textTransform: "uppercase",
    },
    button: {
      fontWeight: 600,
      fontSize: "0.875rem",
      lineHeight: 1.45,
      letterSpacing: 0,
      textTransform: "none",
    },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: "none",
          border: `1px solid ${materioTokens.colors.divider}`,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          boxShadow: "none",
          minHeight: 36,
          paddingInline: 14,
          "&:focus-visible": {
            outline: `2px solid ${materioTokens.colors.primaryLight}`,
            outlineOffset: 2,
          },
        },
        contained: {
          boxShadow: "none",
          "&:hover": { boxShadow: "none" },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          fontWeight: 500,
          height: 22,
        },
        label: {
          paddingInline: 8,
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          minHeight: 34,
          paddingBlock: 4,
          paddingInline: 14,
          fontSize: "0.875rem",
          fontWeight: 500,
          textTransform: "none",
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          padding: "9px 12px",
          fontSize: "0.8125rem",
          borderColor: materioTokens.colors.divider,
        },
        head: {
          color: materioTokens.colors.textSecondary,
          fontWeight: 600,
          backgroundColor: "rgba(46, 38, 61, 0.025)",
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          backgroundColor: materioTokens.colors.paper,
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 8,
        },
      },
    },
  },
});

const brokers = [
  {
    id: "webull",
    name: "Webull 微牛证券",
    description: "适合美股及港股交易的券商账户",
    accountType: "受托人证券账户",
    markets: ["美股", "港股"],
    fee: "100.00 USD",
    status: "active",
    statusLabel: "Active / 已开通",
    accountNumber: "WB-20260704-001",
    openedAt: "2026-07-01 08:00",
    trustAccount: "FIDERE Trust Account",
    logoUrl: "/logos/webull.ico",
  },
  {
    id: "ibkr",
    name: "IBKR 盈透证券",
    description: "适合全球市场交易的券商账户",
    accountType: "受托人证券账户",
    markets: ["美股", "港股", "全球"],
    fee: "100.00 USD",
    status: "pending",
    statusLabel: "Not Opened / 待开户",
    accountNumber: "",
    openedAt: "-",
    trustAccount: "-",
    logoUrl: "/logos/ibkr.png",
  },
];

const transferRecords = [
  {
    id: "TRF-20260709-e0fdc007",
    date: "2026-07-09",
    type: "信托转券商",
    source: "香港账户",
    target: "Webull 微牛证券",
    currency: "CNY",
    amount: "200.00",
    transferAmount: "400.00",
    fee: "200.00",
    status: "处理中",
  },
  {
    id: "TRF-20260709-3df10607",
    date: "2026-07-09",
    type: "信托转券商",
    source: "美国账户",
    target: "Webull 微牛证券",
    currency: "USD",
    amount: "60.00",
    transferAmount: "100.00",
    fee: "40.00",
    status: "处理中",
  },
  {
    id: "TRF-20260707-14068a8e",
    date: "2026-07-07",
    type: "信托转券商",
    source: "香港账户",
    target: "Webull 微牛证券",
    currency: "USD",
    amount: "10.00",
    transferAmount: "10.00",
    fee: "0.00",
    status: "已完成",
  },
  {
    id: "TRF-20260707-adbbc410",
    date: "2026-07-07",
    type: "信托转券商",
    source: "香港账户",
    target: "Webull 微牛证券",
    currency: "USD",
    amount: "8.00",
    transferAmount: "8.00",
    fee: "0.00",
    status: "处理中",
  },
  {
    id: "TRF-20260707-61d0fe10",
    date: "2026-07-07",
    type: "券商转信托",
    source: "Webull 微牛证券",
    target: "美国账户",
    currency: "USD",
    amount: "6.00",
    transferAmount: "6.00",
    fee: "0.00",
    status: "处理中",
  },
];

const TRANSFER_FEE_USD = 30;

const navItems = [
  { label: "仪表板", icon: DashboardOutlinedIcon },
  { label: "账户", icon: AccountBalanceWalletOutlinedIcon },
  { label: "卡", icon: CreditCardOutlinedIcon },
  { label: "投资", icon: ShowChartRoundedIcon, active: true },
  { label: "交易", icon: PaidOutlinedIcon },
  { label: "信托服务", icon: AssignmentOutlinedIcon },
];

function BrokerLogo({ broker, size = 46 }) {
  return (
    <Avatar
      variant="rounded"
      src={broker.logoUrl}
      alt={`${broker.name} Logo`}
      sx={{
        width: size,
        height: size,
        bgcolor: "background.paper",
        border: "1px solid",
        borderColor: "divider",
        "& img": { width: "68%", height: "68%", objectFit: "contain" },
      }}
    />
  );
}

function Header() {
  return (
    <AppBar
      position="sticky"
      elevation={0}
      color="inherit"
      sx={{
        bgcolor: "background.paper",
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <Toolbar sx={{ minHeight: 54, px: { xs: 2, md: 3 }, gap: { xs: 1.25, sm: 2 } }}>
        <Typography variant="h6" sx={{ mr: { xs: 0, sm: 1 }, fontWeight: 700 }}>
          FIDERE
        </Typography>

        <Stack
          component="nav"
          direction="row"
          spacing={0.5}
          sx={{
            flex: 1,
            overflowX: "auto",
            scrollbarWidth: "none",
            justifyContent: { xs: "flex-end", sm: "flex-start" },
            "&::-webkit-scrollbar": { display: "none" },
          }}
        >
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <Button
                key={item.label}
                size="small"
                variant="text"
                color={item.active ? "primary" : "secondary"}
                startIcon={<Icon fontSize="small" />}
                sx={{
                  px: { xs: 1.25, sm: 1.4 },
                  height: 34,
                  minWidth: "auto",
                  whiteSpace: "nowrap",
                  display: { xs: item.active ? "inline-flex" : "none", sm: "inline-flex" },
                  ...(item.active && { bgcolor: materioTokens.colors.primarySoft }),
                }}
              >
                {item.label}
              </Button>
            );
          })}
        </Stack>

        <Stack direction="row" spacing={0.5} sx={{ display: { xs: "none", sm: "flex" } }}>
          <IconButton size="small" color="secondary" aria-label="语言">
            <LanguageOutlinedIcon fontSize="small" />
          </IconButton>
          <IconButton size="small" color="secondary" aria-label="主题">
            <DarkModeOutlinedIcon fontSize="small" />
          </IconButton>
          <IconButton size="small" color="secondary" aria-label="用户">
            <AccountCircleOutlinedIcon fontSize="small" />
          </IconButton>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}

function OpeningHomePage({ onOpenBroker, onStartOpening }) {
  return (
    <Container maxWidth="md" sx={{ px: { xs: 2, sm: 3 }, py: { xs: 2.5, sm: 3.5, md: 5 } }}>
      <Stack
        spacing={0.6}
        alignItems="flex-start"
        textAlign="left"
        sx={{ mb: { xs: 2, sm: 2.5 } }}
      >
        <Typography variant="overline" color="primary">
          Brokerage Onboarding
        </Typography>
        <Typography variant="h3" sx={{ fontSize: { xs: 26, sm: 30 } }}>
          选择开户券商
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 540, px: 0 }}>
          首次开户只需选择一个券商，开户资料与流程会在下一页完成。
        </Typography>
      </Stack>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
          gap: { xs: 1.5, md: 2 },
          alignItems: "stretch",
        }}
      >
        {brokers.map((broker) => {
          const isDemo = broker.id === "webull";

          return (
            <Card
              key={broker.id}
              sx={{
                minHeight: { xs: "auto", md: 280 },
                borderColor: "divider",
                transition: "border-color 160ms ease, box-shadow 160ms ease",
                "&:hover": {
                  borderColor: "primary.light",
                  boxShadow: materioTokens.shadows.raised,
                },
              }}
            >
              <CardContent
                sx={{ p: { xs: 2, sm: 2.5 }, height: "100%", "&:last-child": { pb: { xs: 2, sm: 2.5 } } }}
              >
                <Stack spacing={1.75} sx={{ height: "100%" }}>
                  <Stack direction="row" spacing={1.5} alignItems="flex-start">
                    <BrokerLogo broker={broker} size={40} />

                    <Box sx={{ minWidth: 0, flex: 1 }}>
                      <Typography
                        variant="h5"
                        sx={{ mb: 0.35, fontSize: { xs: 19, sm: 20 } }}
                      >
                        {broker.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {broker.description}
                      </Typography>
                    </Box>
                  </Stack>

                  <Divider />

                  <Stack spacing={1} sx={{ flex: 1 }}>
                    <BrokerMeta label="账户类型" value={broker.accountType} />
                    <BrokerMeta label="可投市场" value={broker.markets.join(" / ")} />
                    <BrokerMeta label="开户费用" value={broker.fee} muted />
                  </Stack>

                  <Button
                    fullWidth
                    variant={isDemo ? "outlined" : "contained"}
                    endIcon={<ArrowForwardIosRoundedIcon sx={{ fontSize: 14 }} />}
                    onClick={() =>
                      isDemo ? onOpenBroker(broker.id) : onStartOpening(broker.id)
                    }
                    sx={{ minHeight: 40 }}
                  >
                    {isDemo ? "查看账户" : "开始开户"}
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          );
        })}
      </Box>
    </Container>
  );
}

function BrokerMeta({ label, value, muted = false }) {
  return (
    <Stack direction="row" spacing={1.5} alignItems="baseline" justifyContent="space-between">
      <Typography variant="caption" color="text.secondary">
        {label}
      </Typography>
      <Typography variant="body2" color={muted ? "text.secondary" : "text.primary"} sx={{ fontWeight: 500, textAlign: "right" }}>
        {value}
      </Typography>
    </Stack>
  );
}

function DetailPage({ broker, onBack, onOpenAnother }) {
  const [notice, setNotice] = useState("");
  const [recordTab, setRecordTab] = useState("全部");
  const [transferType, setTransferType] = useState(null);
  const [transferForm, setTransferForm] = useState({
    amount: "",
    currency: "USD",
  });

  const openTransferDialog = (direction) => {
    setTransferType(direction);
    setTransferForm({ amount: "", currency: "USD" });
  };

  const closeTransferDialog = () => setTransferType(null);

  const updateTransferForm = (field, value) => {
    setTransferForm((current) => ({ ...current, [field]: value }));
  };

  const submitTransfer = () => {
    const directionText = transferType === "in" ? "转入" : "转出";
    setNotice(`已提交${directionText}申请，包含 USD ${TRANSFER_FEE_USD.toFixed(2)} 转账手续费，等待审核。`);
    closeTransferDialog();
    window.setTimeout(() => setNotice(""), 2800);
  };

  const accountInfo = [
    { label: "账户编号", value: broker.accountNumber, mobileSpan: 2 },
    { label: "账户类型", value: broker.accountType },
    { label: "开户日期", value: broker.openedAt },
    { label: "可投市场", value: broker.markets.join(" / ") },
    { label: "账户状态", value: broker.statusLabel },
    { label: "关联账户", value: broker.trustAccount, mobileSpan: 2 },
  ];

  const visibleRecords =
    recordTab === "全部"
      ? transferRecords
      : transferRecords.filter((record) => record.status === recordTab);

  return (
    <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 }, py: { xs: 2, md: 3 } }}>
      <Button
        variant="text"
        color="secondary"
        startIcon={<ArrowBackRoundedIcon />}
        onClick={onBack}
        sx={{ mb: 1, px: 0.75 }}
      >
        返回投资账户
      </Button>

      <Paper
        elevation={0}
        sx={{
          p: { xs: 1.75, sm: 2 },
          mb: 1.5,
          border: "1px solid",
          borderColor: "divider",
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "stretch", sm: "center" }}
          spacing={1.5}
        >
          <Stack direction="row" spacing={1.5} alignItems="center" sx={{ minWidth: 0 }}>
            <BrokerLogo broker={broker} size={40} />
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="overline" color="primary">
                Brokerage Account
              </Typography>
              <Stack direction="row" spacing={0.8} alignItems="center" useFlexGap flexWrap="wrap">
                <Typography variant="h4" sx={{ fontSize: { xs: 20, sm: 22 } }}>
                  Webull 微牛证券
                </Typography>
                <Chip
                  label={broker.statusLabel}
                  size="small"
                  sx={{
                    height: 22,
                    color: "success.main",
                    bgcolor: materioTokens.colors.successSoft,
                  }}
                />
              </Stack>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.35 }}>
                账户已开通，可查看账户信息并提交资金划转申请。
              </Typography>
            </Box>
          </Stack>

          <Stack spacing={0.6} alignItems={{ xs: "stretch", sm: "flex-end" }}>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "repeat(2, minmax(0, 1fr))", sm: "auto auto auto" },
                gap: 0.75,
                width: { xs: "100%", sm: "auto" },
              }}
            >
              <Button
                variant="contained"
                onClick={() => openTransferDialog("in")}
                sx={{ minWidth: 72 }}
              >
                转入
              </Button>
              <Button
                variant="outlined"
                color="primary"
                onClick={() => openTransferDialog("out")}
                sx={{ minWidth: 72 }}
              >
                转出
              </Button>
              <Button
                variant="text"
                color="primary"
                endIcon={<ArrowForwardIosRoundedIcon sx={{ fontSize: 14 }} />}
                onClick={onOpenAnother}
                sx={{ gridColumn: { xs: "1 / -1", sm: "auto" }, px: 1 }}
              >
                开通其他券商
              </Button>
            </Box>
            {notice && (
              <Typography variant="caption" color="success.main" sx={{ textAlign: { sm: "right" } }}>
                {notice}
              </Typography>
            )}
          </Stack>
        </Stack>
      </Paper>

      <SectionCard title="账户信息" dense>
        <Box
          data-section="account-info-grid"
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "repeat(2, minmax(0, 1fr))", md: "repeat(3, minmax(0, 1fr))" },
            columnGap: { xs: 1.5, md: 2 },
            borderTop: "1px solid",
            borderColor: "divider",
          }}
        >
          {accountInfo.map((item) => (
            <InfoItem key={item.label} label={item.label} value={item.value} mobileSpan={item.mobileSpan} />
          ))}
        </Box>
      </SectionCard>

      <SectionCard title="资金划转记录" description="最近信托账户与券商账户之间的内部资金划转记录。">
        <Tabs
          value={recordTab}
          onChange={(_, nextValue) => setRecordTab(nextValue)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{ mb: 0.5, minHeight: 36, borderBottom: "1px solid", borderColor: "divider" }}
        >
          {["全部", "处理中", "已完成", "已拒绝"].map((label) => (
            <Tab key={label} value={label} label={label} />
          ))}
        </Tabs>
        <TableContainer sx={{ overflowX: "auto", border: "1px solid", borderColor: "divider" }}>
          <Table
            size="small"
            sx={{
              minWidth: 1080,
              tableLayout: "fixed",
              "& .MuiTableCell-root": { borderColor: "divider" },
            }}
            aria-label="资金划转记录"
          >
            <colgroup>
              <col style={{ width: 100 }} />
              <col style={{ width: 106 }} />
              <col style={{ width: 140 }} />
              <col style={{ width: 145 }} />
              <col style={{ width: 60 }} />
              <col style={{ width: 250 }} />
              <col style={{ width: 90 }} />
              <col style={{ width: 190 }} />
            </colgroup>
            <TableHead>
              <TableRow>
                {["日期", "类型", "来源账户", "目标账户", "币种", "金额", "状态", "参考编号"].map(
                  (label) => (
                    <TableCell
                      key={label}
                      sx={{
                        py: 1.25,
                        bgcolor: "rgba(46, 100, 217, 0.025)",
                        color: "text.secondary",
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {label}
                    </TableCell>
                  ),
                )}
              </TableRow>
            </TableHead>
            <TableBody>
              {visibleRecords.map((record) => (
                <TableRow
                  key={record.id}
                  hover
                  sx={{
                    height: 68,
                    "&:hover": { bgcolor: "rgba(46, 100, 217, 0.025)" },
                  }}
                >
                  <TableCell sx={{ py: 1.35, whiteSpace: "nowrap" }}>{record.date}</TableCell>
                  <TableCell sx={{ py: 1.35, fontWeight: 600, whiteSpace: "nowrap" }}>{record.type}</TableCell>
                  <TableCell sx={{ py: 1.35, whiteSpace: "nowrap" }}>{record.source}</TableCell>
                  <TableCell sx={{ py: 1.35, whiteSpace: "nowrap" }}>{record.target}</TableCell>
                  <TableCell sx={{ py: 1.35, whiteSpace: "nowrap" }}>{record.currency}</TableCell>
                  <TableCell sx={{ py: 1.05 }}>
                    <Stack spacing={0.25}>
                      <Typography
                        variant="subtitle2"
                        color={record.status === "已完成" ? "success.dark" : "primary.main"}
                        sx={{ fontWeight: 700, lineHeight: 1.25 }}
                      >
                        {record.amount}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: "nowrap" }}>
                        转账金额 {record.transferAmount} / 手续费 {record.fee}
                      </Typography>
                    </Stack>
                  </TableCell>
                  <TableCell sx={{ py: 1.35 }}>
                    <Chip
                      label={record.status}
                      size="small"
                      sx={statusChipSx(record.status)}
                    />
                  </TableCell>
                  <TableCell sx={{ py: 1.35, color: "text.secondary", whiteSpace: "nowrap" }}>
                    {record.id}
                  </TableCell>
                </TableRow>
              ))}
              {visibleRecords.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} align="center" sx={{ py: 4, color: "text.secondary" }}>
                    暂无相关资金划转记录
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </SectionCard>

      <TransferDialog
        broker={broker}
        open={Boolean(transferType)}
        type={transferType}
        form={transferForm}
        onChange={updateTransferForm}
        onClose={closeTransferDialog}
        onSubmit={submitTransfer}
      />
    </Container>
  );
}

function SectionCard({ title, description, children, dense = false }) {
  return (
    <Paper
      component="section"
      elevation={0}
      sx={{ mb: 1.5, border: "1px solid", borderColor: "divider" }}
    >
      <Box
        sx={{
          p: dense ? { xs: 1.5, md: 1.75 } : { xs: 1.75, md: 2 },
        }}
      >
        <Box sx={{ mb: description ? 1.1 : 0.75 }}>
          <Typography variant="h5" sx={{ fontSize: { xs: 17, sm: 18 } }}>
            {title}
          </Typography>
          {description && (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.35 }}>
              {description}
            </Typography>
          )}
        </Box>
        {children}
      </Box>
    </Paper>
  );
}

function TransferDialog({ broker, open, type, form, onChange, onClose, onSubmit }) {
  const isTransferIn = type === "in";
  const title = isTransferIn ? "转入至证券账户" : "从证券账户转出";
  const trustAccount = broker.trustAccount;
  const brokerageAccount = `${broker.name}账户`;
  const fromAccount = isTransferIn ? trustAccount : brokerageAccount;
  const toAccount = isTransferIn ? brokerageAccount : trustAccount;
  const amountValue = Number(form.amount || 0);
  const transferAmount = amountValue > 0 ? `${form.currency} ${amountValue.toFixed(2)}` : `${form.currency} 0.00`;
  const transferFee = `USD ${TRANSFER_FEE_USD.toFixed(2)}`;
  const estimatedDebit =
    amountValue <= 0
      ? `${form.currency} 0.00 + ${transferFee}`
      : form.currency === "USD"
        ? `USD ${(amountValue + TRANSFER_FEE_USD).toFixed(2)}`
        : `${transferAmount} + ${transferFee}`;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          boxShadow: "0 12px 32px rgba(46, 38, 61, 0.14)",
        },
      }}
    >
      <DialogTitle component="div" sx={{ px: { xs: 2, sm: 3 }, pt: { xs: 2.2, sm: 2.5 }, pb: 1 }}>
        <Typography variant="h5">{title}</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.35 }}>
          {isTransferIn
            ? "从信托账户转入证券账户，提交后进入内部审核。"
            : "从证券账户转出至信托账户，提交后进入内部审核。"}
        </Typography>
      </DialogTitle>
      <DialogContent sx={{ px: { xs: 2, sm: 3 }, pt: 1, pb: 1.5 }}>
        <Stack spacing={1.5}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr auto 1fr" },
              gap: { xs: 1, sm: 1.25 },
              alignItems: "stretch",
            }}
          >
            <AccountSummary label="付款账户" value={fromAccount} />
            <Box
              sx={{
                display: { xs: "none", sm: "flex" },
                alignItems: "center",
                color: "text.secondary",
              }}
            >
              <ArrowForwardIosRoundedIcon sx={{ fontSize: 14 }} />
            </Box>
            <AccountSummary label="收款账户" value={toAccount} />
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "minmax(0, 1fr) 160px" },
              gap: 1.5,
            }}
          >
            <TextField
              size="small"
              label="金额"
              type="number"
              value={form.amount}
              placeholder="0.00"
              autoFocus
              onChange={(event) => onChange("amount", event.target.value)}
              inputProps={{ min: 0, step: "0.01" }}
            />
            <TextField
              size="small"
              select
              label="币种"
              value={form.currency}
              onChange={(event) => onChange("currency", event.target.value)}
            >
              {["USD", "HKD"].map((currency) => (
                <MenuItem key={currency} value={currency}>
                  {currency}
                </MenuItem>
              ))}
            </TextField>
          </Box>

          <Box
            sx={{
              px: 1.5,
              py: 1.15,
              borderRadius: 1,
              bgcolor: materioTokens.colors.surfaceTint,
            }}
          >
            <Stack spacing={0.75}>
              <SummaryRow label="划转金额" value={transferAmount} />
              <SummaryRow label="转账手续费" value={transferFee} emphasized />
              <Divider />
              <SummaryRow label="预计扣款金额" value={estimatedDebit} strong />
            </Stack>
          </Box>
        </Stack>
      </DialogContent>
      <DialogActions
        sx={{
          px: { xs: 2, sm: 3 },
          pt: 0,
          pb: { xs: 2, sm: 2.5 },
          gap: 1,
        }}
      >
        <Button variant="outlined" color="secondary" onClick={onClose}>
          取消
        </Button>
        <Button variant="contained" onClick={onSubmit} disabled={amountValue <= 0} sx={{ minWidth: 96 }}>
          提交审核
        </Button>
      </DialogActions>
    </Dialog>
  );
}

function SummaryRow({ label, value, emphasized = false, strong = false }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1.25 }}>
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
      <Typography
        variant={strong ? "subtitle2" : "body2"}
        color={emphasized ? "warning.dark" : "text.primary"}
        sx={{ fontWeight: strong || emphasized ? 700 : 500, textAlign: "right" }}
      >
        {value}
      </Typography>
    </Box>
  );
}

function AccountSummary({ label, value }) {
  return (
    <Box
      sx={{
        minHeight: 54,
        px: 1.25,
        py: 1,
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 1,
        bgcolor: materioTokens.colors.surfaceTint,
      }}
    >
      <Typography variant="caption" color="text.secondary">
        {label}
      </Typography>
      <Typography variant="subtitle2" sx={{ mt: 0.35, overflowWrap: "anywhere" }}>
        {value}
      </Typography>
    </Box>
  );
}

function InfoItem({ label, value, mobileSpan = 1 }) {
  return (
    <Box
      sx={{
        gridColumn: { xs: `span ${mobileSpan}`, md: "span 1" },
        minHeight: { xs: 50, md: 54 },
        px: { xs: 0, md: 0.25 },
        py: { xs: 0.85, md: 1 },
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <Typography
        variant="caption"
        color="text.secondary"
        sx={{
          display: "block",
        }}
      >
        {label}
      </Typography>
      <Typography
        variant="subtitle2"
        sx={{
          mt: 0.2,
          minWidth: 0,
          overflowWrap: "anywhere",
        }}
      >
        {value}
      </Typography>
    </Box>
  );
}

function statusChipSx(status) {
  const colorMap = {
    处理中: { color: "primary.main", bgcolor: "rgba(46, 100, 217, 0.1)" },
    已完成: { color: "success.main", bgcolor: materioTokens.colors.successSoft },
    已拒绝: { color: "error.main", bgcolor: materioTokens.colors.errorSoft },
  };

  return colorMap[status] || colorMap["处理中"];
}

const openingSteps = ["确认开户费用", "上传资料", "提交审核"];

const openingDocuments = [
  { id: "identity", title: "身份证明", description: "护照或身份证等有效身份证明文件" },
  { id: "address", title: "地址证明", description: "近三个月银行账单、水电账单或地址证明文件" },
  { id: "authorization", title: "开户授权文件", description: "签署后的券商开户授权或相关声明文件" },
];

function OpeningPage({ broker, onBack }) {
  const [activeStep, setActiveStep] = useState(0);
  const [uploadedDocs, setUploadedDocs] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [feeConfirmed, setFeeConfirmed] = useState(false);
  const accountType = broker.accountType;
  const processingTime = "3-7 个工作日";
  const openingFee = "100.00 USD";

  const handleUpload = (documentId, fileList) => {
    const file = fileList?.[0];
    if (!file) return;
    setUploadedDocs((current) => ({ ...current, [documentId]: file.name }));
  };

  const uploadedCount = Object.keys(uploadedDocs).length;
  const uploadComplete = uploadedCount === openingDocuments.length;

  return (
    <Container maxWidth="md" sx={{ px: { xs: 2, sm: 3 }, py: { xs: 2, md: 3 } }}>
      <Button
        variant="text"
        color="secondary"
        startIcon={<ArrowBackRoundedIcon />}
        onClick={onBack}
        sx={{ mb: 1, px: 0.75 }}
      >
        返回投资账户
      </Button>

      <Paper elevation={0} sx={{ border: "1px solid", borderColor: "divider", overflow: "hidden" }}>
        <Box
          sx={{
            px: { xs: 1.25, sm: 2.5 },
            py: { xs: 1.5, sm: 1.75 },
            borderBottom: "1px solid",
            borderColor: "divider",
            bgcolor: materioTokens.colors.surfaceTint,
          }}
        >
            <Stepper
              activeStep={activeStep}
              alternativeLabel
              sx={{
                "& .MuiStepLabel-label": {
                  mt: 0.5,
                  fontSize: { xs: "0.6875rem", sm: "0.75rem" },
                  fontWeight: 500,
                },
                "& .MuiStepIcon-root": {
                  fontSize: 22,
                },
                "& .MuiStepIcon-root.Mui-active, & .MuiStepIcon-root.Mui-completed": {
                  color: "primary.main",
                },
              }}
            >
              {openingSteps.map((label) => (
                <Step key={label}>
                  <StepLabel>{label}</StepLabel>
                </Step>
              ))}
            </Stepper>
        </Box>

        {activeStep === 0 && (
          <Box sx={{ p: { xs: 2, sm: 2.5 } }}>
              <Stack spacing={2}>
                <Stack
                  direction="row"
                  spacing={1.25}
                  alignItems="center"
                  justifyContent="space-between"
                >
                  <Stack direction="row" spacing={1.25} alignItems="center">
                    <BrokerLogo broker={broker} size={38} />
                    <Box>
                      <Typography variant="overline" color="primary">
                        Brokerage Onboarding
                      </Typography>
                      <Typography variant="h4">确认开户费用</Typography>
                    </Box>
                  </Stack>
                  <Typography variant="caption" color="text.secondary" sx={{ whiteSpace: "nowrap" }}>
                    步骤 1 / 3
                  </Typography>
                </Stack>

                <Typography variant="body2" color="text.secondary">
                  请核对已选择券商与本次开户行政收费，确认后进入资料上传步骤。
                </Typography>

                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))" },
                    columnGap: { sm: 2 },
                    borderTop: "1px solid",
                    borderColor: "divider",
                  }}
                >
                  <OpeningInfoItem label="已选择券商" value={broker.name} logo={broker} />
                  <OpeningInfoItem label="账户类型" value={accountType} />
                  <OpeningInfoItem label="预计处理时间" value={processingTime} />
                  <OpeningInfoItem label="开户费用" value={openingFee} emphasized />
                </Box>

                <Typography variant="caption" color="text.secondary">
                  该费用为一次性行政处理费用，不包含后续交易佣金、平台费或第三方费用。
                </Typography>

                <FormControlLabel
                  control={
                    <Checkbox
                      size="small"
                      checked={feeConfirmed}
                      onChange={(event) => setFeeConfirmed(event.target.checked)}
                    />
                  }
                  label="我已阅读并确认开户费用及相关说明，理解该费用为一次性行政收费。"
                  sx={{
                    alignItems: "flex-start",
                    m: 0,
                    color: "text.secondary",
                    "& .MuiCheckbox-root": {
                      mt: -0.35,
                      ml: -0.5,
                    },
                    "& .MuiFormControlLabel-label": {
                      fontSize: "0.8125rem",
                      lineHeight: 1.45,
                    },
                  }}
                />

                <Stack direction={{ xs: "column-reverse", sm: "row" }} spacing={1} justifyContent="flex-end">
                  <Button variant="outlined" color="secondary" onClick={onBack}>
                    返回选择券商
                  </Button>
                  <Button
                    variant="contained"
                    endIcon={<ArrowForwardIosRoundedIcon />}
                    onClick={() => setActiveStep(1)}
                    disabled={!feeConfirmed}
                  >
                    确认并上传资料
                  </Button>
                </Stack>
              </Stack>
          </Box>
        )}

        {activeStep === 1 && (
          <Box sx={{ p: { xs: 2, sm: 2.5 } }}>
              <Stack spacing={2}>
                <Stack direction="row" alignItems="center" justifyContent="space-between">
                  <Box>
                    <Typography variant="overline" color="primary">Brokerage Onboarding</Typography>
                    <Typography variant="h4">上传资料</Typography>
                  </Box>
                  <Typography variant="caption" color="text.secondary">步骤 2 / 3</Typography>
                </Stack>

                <Typography variant="body2" color="text.secondary">
                  请上传开户所需资料，文件会随开户申请一起提交给内部审核。
                </Typography>

                <Box sx={{ borderTop: "1px solid", borderBottom: "1px solid", borderColor: "divider" }}>
                  {openingDocuments.map((document, index) => (
                    <DocumentUploadRow
                      key={document.id}
                      document={document}
                      fileName={uploadedDocs[document.id]}
                      onUpload={handleUpload}
                      divider={index < openingDocuments.length - 1}
                    />
                  ))}
                </Box>

                <Stack direction={{ xs: "column", sm: "row" }} spacing={1} justifyContent="space-between">
                  <Typography
                    variant="body2"
                    color={uploadComplete ? "success.main" : "text.secondary"}
                    sx={{ alignSelf: { sm: "center" } }}
                  >
                    已上传 {uploadedCount} / {openingDocuments.length} 项资料
                  </Typography>
                  <Stack direction={{ xs: "column-reverse", sm: "row" }} spacing={1}>
                    <Button variant="outlined" color="secondary" onClick={() => setActiveStep(0)}>
                      上一步
                    </Button>
                    <Button
                      variant="contained"
                      endIcon={<ArrowForwardIosRoundedIcon />}
                      onClick={() => setActiveStep(2)}
                      disabled={!uploadComplete}
                    >
                      继续提交审核
                    </Button>
                  </Stack>
                </Stack>
              </Stack>
          </Box>
        )}

        {activeStep === 2 && (
          <Box sx={{ p: { xs: 2, sm: 2.5 } }}>
              <Stack spacing={2}>
                <Stack direction="row" alignItems="center" justifyContent="space-between">
                  <Box>
                    <Typography variant="overline" color="primary">Brokerage Onboarding</Typography>
                    <Typography variant="h4">提交审核</Typography>
                  </Box>
                  <Typography variant="caption" color="text.secondary">步骤 3 / 3</Typography>
                </Stack>

                <Typography variant="body2" color="text.secondary">
                  请确认开户申请信息无误，提交后将进入内部审核流程。
                </Typography>

                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", sm: "repeat(3, minmax(0, 1fr))" },
                    columnGap: { sm: 2 },
                    borderTop: "1px solid",
                    borderColor: "divider",
                  }}
                >
                  <OpeningInfoItem label="券商" value={broker.name} />
                  <OpeningInfoItem label="开户费用" value={openingFee} emphasized />
                  <OpeningInfoItem label="资料状态" value={`已上传 ${uploadedCount} 项`} />
                </Box>

                {submitted && (
                  <Box
                    sx={{
                      px: 1.5,
                      py: 1.25,
                      borderRadius: 1,
                      bgcolor: materioTokens.colors.successSoft,
                    }}
                  >
                    <Typography variant="subtitle2" color="success.main">
                      开户申请已提交审核
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.35 }}>
                      预计处理时间为 {processingTime}，审核结果会在账户页面更新。
                    </Typography>
                  </Box>
                )}

                <Stack direction={{ xs: "column-reverse", sm: "row" }} spacing={1} justifyContent="flex-end">
                  <Button variant="outlined" color="secondary" onClick={() => setActiveStep(1)} disabled={submitted}>
                    上一步
                  </Button>
                  <Button variant="contained" onClick={() => setSubmitted(true)} disabled={submitted}>
                    提交审核
                  </Button>
                </Stack>
              </Stack>
          </Box>
        )}
      </Paper>
    </Container>
  );
}

function OpeningInfoItem({ label, value, emphasized = false, logo }) {
  return (
    <Box
      sx={{
        minHeight: 58,
        py: 1,
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <Typography variant="caption" color="text.secondary">
        {label}
      </Typography>
      <Stack direction="row" spacing={0.8} alignItems="center" sx={{ mt: 0.25 }}>
        {logo && <BrokerLogo broker={logo} size={24} />}
        <Typography variant="subtitle2" color="text.primary" sx={{ fontWeight: emphasized ? 600 : 500 }}>
          {value}
        </Typography>
      </Stack>
    </Box>
  );
}

function DocumentUploadRow({ document, fileName, onUpload, divider }) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", sm: "1fr auto" },
        gap: 1,
        alignItems: "center",
        py: 1.15,
        borderBottom: divider ? "1px solid" : "none",
        borderColor: "divider",
      }}
    >
      <Stack direction="row" spacing={1.2} alignItems="center">
        <Box
          sx={{
            width: 34,
            height: 34,
            display: "grid",
            placeItems: "center",
            borderRadius: 1,
            bgcolor: fileName ? materioTokens.colors.primarySoft : materioTokens.colors.surfaceTint,
            color: fileName ? "success.main" : "text.secondary",
          }}
        >
          <UploadFileOutlinedIcon sx={{ fontSize: 19 }} />
        </Box>
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="subtitle2">{document.title}</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.2 }}>
            {fileName || document.description}
          </Typography>
        </Box>
      </Stack>
      <Button size="small" variant="outlined" component="label" startIcon={<UploadFileOutlinedIcon />}>
        {fileName ? "重新上传" : "上传文件"}
        <input hidden type="file" onChange={(event) => onUpload(document.id, event.target.files)} />
      </Button>
    </Box>
  );
}

function getRouteFromHash() {
  const hash = window.location.hash || "#/invest";
  const [, section, brokerId] = hash.split("/");

  if (section === "open" && brokerId) return { name: "opening", brokerId };
  if (section === "open") return { name: "openHome" };
  if (section === "invest" && brokerId) return { name: "detail", brokerId };

  return { name: "list" };
}

export function App() {
  const [route, setRoute] = useState(getRouteFromHash);

  useEffect(() => {
    if (!window.location.hash) window.history.replaceState(null, "", "#/invest");

    const handleHashChange = () => setRoute(getRouteFromHash());
    window.addEventListener("hashchange", handleHashChange);

    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [route.name, route.brokerId]);

  const navigate = (nextRoute) => {
    const nextHash =
      nextRoute.name === "detail"
        ? `#/invest/${nextRoute.brokerId}`
        : nextRoute.name === "opening"
          ? `#/open/${nextRoute.brokerId}`
          : nextRoute.name === "openHome"
            ? "#/open"
            : "#/invest";

    window.location.hash = nextHash;
    setRoute(nextRoute);
  };

  const activeBroker = brokers.find((broker) => broker.id === route.brokerId) || brokers[0];

  return (
    <ThemeProvider theme={materioTheme}>
      <CssBaseline />
      <GlobalStyles
        styles={{
          body: {
            backgroundColor: materioTokens.colors.bodyBg,
          },
          "::selection": {
            backgroundColor: "rgba(46, 100, 217, 0.18)",
          },
        }}
      />
      <Header />
      {(route.name === "list" || route.name === "openHome") && (
        <OpeningHomePage
          onOpenBroker={(brokerId) => navigate({ name: "detail", brokerId })}
          onStartOpening={(brokerId) => navigate({ name: "opening", brokerId })}
        />
      )}
      {route.name === "detail" && (
        <DetailPage
          broker={activeBroker}
          onBack={() => navigate({ name: "list" })}
          onOpenAnother={() => navigate({ name: "openHome" })}
        />
      )}
      {route.name === "opening" && (
        <OpeningPage broker={activeBroker} onBack={() => navigate({ name: "list" })} />
      )}
    </ThemeProvider>
  );
}
