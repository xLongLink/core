import { useSidebar } from '@xlonglink/core/hooks';
import { Dashboard } from '@xlonglink/core/layouts';
import {
    AreaChart,
    Badge,
    BarChart,
    Box,
    Button,
    Card,
    ChartLegend,
    DataGrid,
    Grid,
    Heading,
    Icon,
    Item,
    Link as CoreLink,
    PieChart,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
    Tabs,
    Text,
    ThemeToggle
} from '@xlonglink/core/ui';
import { ArrowLeft, LayoutDashboard, Package, PanelsTopLeft, Table2, TableProperties } from 'lucide-react';
import { useState } from 'react';
import { Link, useSearchParams } from 'react-router';

export const frontmatter = {
    title: 'Orders dashboard',
    section: 'Layouts',
    icon: 'package',
    order: 9.5,
    standalone: true
};

const orders = [
    { id: 1048, customer: 'Alice Chen', status: 'Pending' },
    { id: 1047, customer: 'Sam Rivera', status: 'Shipped' },
    { id: 1046, customer: 'Jordan Lee', status: 'Delivered' },
    { id: 1045, customer: 'Elena Rossi', status: 'Pending' },
    { id: 1044, customer: 'Mara Lind', status: 'Shipped' },
    { id: 1043, customer: 'Noah Park', status: 'Delivered' }
];

const sections = [
    { title: 'Dashboard', icon: LayoutDashboard, content: Overview },
    { title: 'Orders', icon: Package, content: Orders },
    { title: 'Table', icon: Table2, content: OrderTable },
    { title: 'Datatable', icon: TableProperties, content: OrderGrid },
    { title: 'Item', icon: PanelsTopLeft, content: CompanyDetail }
];

export default function Showcase() {
    const [params] = useSearchParams();
    const view = params.get('view') ?? 'orders';
    const { title, content: Content } = sections.find((section) => section.title.toLowerCase() === view) ?? sections[1];
    return (
        <Dashboard breadcrumb={title} actions={<ThemeToggle />} navigation={<Navigation title={title} />}>
            <Stack fill container="5xl" padding={4} gap={4}>
                {Content !== CompanyDetail && <Heading level={1}>{title}</Heading>}
                <Content />
            </Stack>
        </Dashboard>
    );
}

function Navigation({ title }) {
    const { setOpenMobile } = useSidebar();
    return (
        <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton render={<Link to="/layouts/dashboard" />} tooltip="Back to dashboard guide">
                    <ArrowLeft aria-hidden />
                    <span>Back to dashboard guide</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
            {sections.map(({ title: name, icon: Icon }) => (
                <SidebarMenuItem key={name}>
                    <SidebarMenuButton
                        render={<Link to={`?view=${name.toLowerCase()}`} />}
                        onClick={() => setOpenMobile(false)}
                        tooltip={name}
                        aria-current={title === name ? 'page' : undefined}
                        isActive={title === name}
                    >
                        <Icon aria-hidden />
                        <span>{name}</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            ))}
        </SidebarMenu>
    );
}

function Orders() {
    const [pending, setPending] = useState(false);
    const open = orders.filter((order) => order.status === 'Pending');
    return (
        <>
            <Card
                title="Awaiting shipment"
                action={
                    <Button size="sm" variant="outline" onClick={() => setPending(!pending)}>
                        {pending ? 'Show all orders' : 'Show pending only'}
                    </Button>
                }
            >
                <OrderTable rows={open} />
            </Card>
            <Heading level={2}>{pending ? 'Pending orders' : 'All orders'}</Heading>
            <OrderGrid rows={pending ? open : orders} />
        </>
    );
}

function orderStatus(status) {
    const variants = { Pending: 'warning', Shipped: 'info', Delivered: 'success' };
    return <Badge variant={variants[status] ?? 'outline'}>{status}</Badge>;
}

function OrderTable({ rows = orders }) {
    return (
        <Table wrap aria-label="Customer orders">
            <TableHeader>
                <TableRow>
                    <TableHead>Order</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead align="end">Status</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {rows.map((order) => (
                    <TableRow key={order.id}>
                        <TableCell>#{order.id}</TableCell>
                        <TableCell>{order.customer}</TableCell>
                        <TableCell align="end">{orderStatus(order.status)}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}

function OrderGrid({ rows = orders }) {
    return (
        <DataGrid
            data={rows}
            columns={[{ key: 'id', label: 'Order' }, { key: 'customer' }, { key: 'status', render: orderStatus }]}
            searchable
            sortable
            selectable
            pageSize={5}
        />
    );
}

const monthly = [
    { month: 'Jan', placed: 82, shipped: 76 },
    { month: 'Feb', placed: 110, shipped: 98 },
    { month: 'Mar', placed: 94, shipped: 92 },
    { month: 'Apr', placed: 142, shipped: 128 },
    { month: 'May', placed: 135, shipped: 131 },
    { month: 'Jun', placed: 168, shipped: 153 }
];
const series = [
    { key: 'placed', label: 'Placed' },
    { key: 'shipped', label: 'Shipped' }
];

function Overview() {
    const [short, setShort] = useState(false);
    const data = short ? monthly.slice(-3) : monthly;
    const totals = series.map(({ key, label }) => ({ label, count: data.reduce((sum, row) => sum + row[key], 0) }));
    const channels = [
        { channel: 'Web', count: short ? 290 : 476 },
        { channel: 'Mobile', count: short ? 118 : 202 },
        { channel: 'Store', count: short ? 37 : 53 }
    ];
    return (
        <Grid columns={2} gap={4}>
            {totals.map(({ label, count }) => (
                <Card key={label} title={`Orders ${label.toLowerCase()}`}>
                    <Heading level={2}>{count}</Heading>
                </Card>
            ))}
            <Item columns="full">
                <Card
                    title="Order volume"
                    action={
                        <Button size="sm" variant="outline" onClick={() => setShort(!short)}>
                            Show {short ? 6 : 3} months
                        </Button>
                    }
                    footer={<ChartLegend series={series} />}
                >
                    <Box height={260}>
                        <AreaChart
                            data={data}
                            xKey="month"
                            series={series}
                            axes
                            tooltip
                            legend={false}
                            aria-label="Orders placed and shipped by month"
                        />
                    </Box>
                </Card>
            </Item>
            <Card title="Monthly comparison" footer={<ChartLegend series={series} />}>
                <Box height={220}>
                    <BarChart
                        data={data}
                        xKey="month"
                        series={series}
                        axes
                        tooltip
                        legend={false}
                        aria-label="Monthly orders placed and shipped"
                    />
                </Box>
            </Card>
            <Card title="Orders by channel" footer={<ChartLegend data={channels} nameKey="channel" />}>
                <Box height={220}>
                    <PieChart
                        data={channels}
                        nameKey="channel"
                        valueKey="count"
                        tooltip
                        legend={false}
                        aria-label="Orders by sales channel"
                    />
                </Box>
            </Card>
        </Grid>
    );
}

function CompanyDetail() {
    const facts = [
        ['building-2', 'Registered name', 'Alpine Instruments AG'],
        ['hash', 'Company ID', 'CH-1048'],
        ['landmark', 'Legal form', 'Stock corporation (AG)'],
        ['map-pin', 'Registered seat', 'Winterthur, Zürich'],
        ['calendar-days', 'Founded', '2012']
    ];
    return (
        <Stack gap={6} role="article">
            <Stack direction="horizontal" justify="between" align="center" gap={2} wrap="wrap">
                <CoreLink href="/layouts/orders?view=dashboard">
                    <Icon icon="arrow-left" size="sm" /> Dashboard
                </CoreLink>
                <CoreLink href="https://example.org" target="_blank" rel="noopener noreferrer">
                    example.org <Icon icon="arrow-up-right" size="sm" />
                </CoreLink>
            </Stack>
            <Stack direction="horizontal" align="center" gap={4}>
                <Icon icon="mountain" size="xl" tile="frame" />
                <Item size="fill">
                    <Stack gap={1}>
                        <Heading level={1} size={3}>
                            Alpine Instruments
                        </Heading>
                        <Text size="sm" tone="muted">
                            Precision engineering · Winterthur, Switzerland
                        </Text>
                    </Stack>
                </Item>
            </Stack>
            <Grid columns={3} gap={6} align="start">
                <Item columns={2}>
                    <Tabs
                        variant="line"
                        aria-label="Company information"
                        items={[
                            {
                                value: 'overview',
                                label: 'Overview',
                                content: (
                                    <Stack gap={4} paddingBlock={2}>
                                        <Text size="sm">
                                            Alpine Instruments designs and manufactures precision sensors for industrial
                                            machinery. Its Winterthur laboratory calibrates equipment for manufacturers
                                            across Switzerland.
                                        </Text>
                                        <Stack gap={2}>
                                            <Text weight="medium">Products and services</Text>
                                            <Stack direction="horizontal" wrap="wrap" gap={2}>
                                                {['Pressure sensors', 'Temperature probes', 'Calibration'].map(
                                                    (service) => (
                                                        <Badge key={service} variant="outline">
                                                            {service}
                                                        </Badge>
                                                    )
                                                )}
                                            </Stack>
                                        </Stack>
                                    </Stack>
                                )
                            },
                            {
                                value: 'history',
                                label: 'History',
                                content: (
                                    <Stack gap={4} paddingBlock={2}>
                                        {[
                                            [2024, 'Opened a second calibration laboratory.'],
                                            [2018, 'Introduced industrial temperature probes.'],
                                            [2012, 'Founded in Winterthur as a pressure sensor manufacturer.']
                                        ].map(([year, event]) => (
                                            <Stack key={year} direction="horizontal" gap={4}>
                                                <Text size="sm" tone="muted" tabularNums>
                                                    {year}
                                                </Text>
                                                <Item size="fill">
                                                    <Text size="sm">{event}</Text>
                                                </Item>
                                            </Stack>
                                        ))}
                                    </Stack>
                                )
                            },
                            {
                                value: 'contact',
                                label: 'Contact',
                                content: (
                                    <Stack gap={2} paddingBlock={2} align="start">
                                        <Text weight="medium">Alpine Instruments AG</Text>
                                        <Text size="sm">Werkstrasse 12, 8400 Winterthur, Switzerland</Text>
                                        <CoreLink href="mailto:info@example.org">info@example.org</CoreLink>
                                    </Stack>
                                )
                            }
                        ]}
                    />
                </Item>
                <Item>
                    <Stack gap={3} role="complementary" aria-label="Company details">
                        {facts.map(([icon, label, value]) => (
                            <Stack key={label} direction="horizontal" align="start" gap={3}>
                                <Icon icon={icon} size="sm" tile="outline" tone="muted" />
                                <Stack gap={0}>
                                    <Text size="xs" tone="muted">
                                        {label}
                                    </Text>
                                    <Text size="sm" weight="medium">
                                        {value}
                                    </Text>
                                </Stack>
                            </Stack>
                        ))}
                    </Stack>
                </Item>
            </Grid>
        </Stack>
    );
}
