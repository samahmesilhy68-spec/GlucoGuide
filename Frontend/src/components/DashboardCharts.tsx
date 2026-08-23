import { motion } from 'framer-motion';
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RTooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, AreaChart, Area,
  RadialBarChart, RadialBar, Legend,
} from 'recharts';
import { GlassCard, CardAccent } from '@/components/GlassCard';
import {
  predictionDistribution, ageDistribution, hba1cDistribution, monthlyReports,
} from '@/services/mockDashboardData';
import { easeOut } from '@/components/motion';

const tooltipStyle = {
  background: 'hsl(var(--card))',
  border: '1px solid hsl(var(--border))',
  borderRadius: '0.75rem',
  boxShadow: '0 12px 36px -12px hsl(var(--shadow-color) / 0.2)',
  fontSize: '0.75rem',
  color: 'hsl(var(--foreground))',
};

function ChartShell({
  title, subtitle, children, accent = 'brand', className, delay = 0,
}: {
  title: string; subtitle?: string; children: React.ReactNode;
  accent?: 'brand' | 'healthy' | 'warning' | 'danger';
  className?: string; delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: easeOut, delay }}
    >
      <GlassCard className={className}>
        <CardAccent tone={accent} />
        <div className="p-6">
          <div className="mb-4">
            <h3 className="font-display text-base font-bold text-foreground">{title}</h3>
            {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
          </div>
          {children}
        </div>
      </GlassCard>
    </motion.div>
  );
}

export function PredictionDistributionChart({ delay = 0 }: { delay?: number }) {
  const total = predictionDistribution.reduce((s, d) => s + d.value, 0);
  return (
    <ChartShell title="Prediction Distribution" subtitle="Outcome classification across patients" accent="brand" delay={delay}>
      <div className="relative h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={predictionDistribution}
              dataKey="value"
              nameKey="name"
              innerRadius={62}
              outerRadius={92}
              paddingAngle={3}
              stroke="hsl(var(--card))"
              strokeWidth={3}
            >
              {predictionDistribution.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <RTooltip contentStyle={tooltipStyle} />
            <Legend
              verticalAlign="bottom"
              iconType="circle"
              formatter={(v: string) => <span className="text-xs font-medium text-muted-foreground">{v}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pb-12">
          <span className="font-display text-3xl font-extrabold text-foreground">{total}</span>
          <span className="text-xs font-medium text-muted-foreground">Patients</span>
        </div>
      </div>
    </ChartShell>
  );
}

export function AgeDistributionChart({ delay = 0 }: { delay?: number }) {
  return (
    <ChartShell title="Age Distribution" subtitle="Patient count by age group" accent="healthy" delay={delay}>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={ageDistribution} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
            <XAxis dataKey="range" tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} axisLine={false} tickLine={false} allowDecimals={false} />
            <RTooltip contentStyle={tooltipStyle} cursor={{ fill: 'hsl(var(--accent))' }} />
            <Bar dataKey="count" radius={[8, 8, 0, 0]} fill="hsl(var(--chart-3))" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartShell>
  );
}

export function Hba1cDistributionChart({ delay = 0 }: { delay?: number }) {
  const bands = hba1cDistribution.map((d, i) => ({ ...d, fill: ['hsl(var(--healthy))', 'hsl(var(--warning))', 'hsl(var(--chart-4))', 'hsl(var(--danger))'][i] }));
  return (
    <ChartShell title="HbA1c Distribution" subtitle="Patients grouped by glycemic band" accent="warning" delay={delay}>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={bands} layout="vertical" margin={{ top: 8, right: 16, left: 8, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} axisLine={false} tickLine={false} allowDecimals={false} />
            <YAxis type="category" dataKey="band" tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} axisLine={false} tickLine={false} width={96} />
            <RTooltip contentStyle={tooltipStyle} cursor={{ fill: 'hsl(var(--accent))' }} />
            <Bar dataKey="count" radius={[0, 8, 8, 0]} barSize={22}>
              {bands.map((b) => <Cell key={b.band} fill={b.fill} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartShell>
  );
}

export function MonthlyReportsChart({ delay = 0 }: { delay?: number }) {
  return (
    <ChartShell title="Monthly Reports" subtitle="Reports generated vs predictions run" accent="brand" delay={delay}>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={monthlyReports} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <defs>
              <linearGradient id="gReports" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.4} />
                <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gPred" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(var(--secondary))" stopOpacity={0.4} />
                <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} axisLine={false} tickLine={false} />
            <RTooltip contentStyle={tooltipStyle} />
            <Legend iconType="circle" formatter={(v: string) => <span className="text-xs font-medium text-muted-foreground">{v}</span>} />
            <Area type="monotone" dataKey="reports" stroke="hsl(var(--primary))" strokeWidth={2.5} fill="url(#gReports)" />
            <Area type="monotone" dataKey="predictions" stroke="hsl(var(--secondary))" strokeWidth={2.5} fill="url(#gPred)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </ChartShell>
  );
}

/** Compact radial gauge used inside the drawer — confidence per patient. */
export function ConfidenceGauge({ value, size = 140 }: { value: number; size?: number }) {
  const data = [{ name: 'confidence', value, fill: value >= 80 ? 'hsl(var(--healthy))' : value >= 60 ? 'hsl(var(--warning))' : 'hsl(var(--danger))' }];
  return (
    <div style={{ width: size, height: size }}>
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart innerRadius="68%" outerRadius="100%" data={data} startAngle={90} endAngle={-270}>
          <RadialBar background={{ fill: 'hsl(var(--muted))' }} dataKey="value" cornerRadius={10} />
        </RadialBarChart>
      </ResponsiveContainer>
    </div>
  );
}
