import { useContext, useMemo } from "react";
import { MedicationContext } from "../context/MedicationContext";

import { Row, Col, Card, Statistic } from "antd";
import { MedicineBoxOutlined } from "@ant-design/icons";
import styled from "styled-components";

const DashboardWrapper = styled.div`
  background: #f5f7fb;
  min-height: calc(100vh - 56px);
  padding: 30px;
`;

const StatCard = styled(Card)`
  border-radius: 10px;
  box-shadow: 0px 6px 16px rgba(0,0,0,0.08);
   background: ${({ variant }) => {
    switch (variant) {
      case "taken":
        return "#e6f7ec";   // faint green
      case "pending":
        return "#fff7e6";   // faint yellow
      case "today":
        return "#e6f4ff";   // faint blue
      default:
        return "#ffffff";   // total
    }
  }};
`;

const Dashboard = () => {

  const { medications } = useContext(MedicationContext);

  // overall stats for dashboard
  const stats = useMemo(() => {

// total meds
  const total = medications.length;

  // doses taken today
  const today = new Date().toISOString().split("T")[0];

  let taken = 0;

  medications.forEach(med => {
    if (
        // check if any dose was taken today
      med.history?.some(entry => entry.date === today)
    ) {
      taken++;
    }
  });
 // pending doses total - taken
  const pending = total - taken;

  return {
    total,
    taken,
    pending,
    dosesToday: total
  };

}, [medications]);

  return (

    <DashboardWrapper>

      <h2 style={{marginBottom:30}}>Dashboard</h2>

      <Row gutter={[20,20]}>

        <Col span={6}>
          <StatCard variant="total">
            <Statistic
              title="Total Medications"
              value={stats.total}
              prefix={<MedicineBoxOutlined />}
            />
          </StatCard>
        </Col>

        <Col span={6}>
          <StatCard variant="today">
            <Statistic
              title="Medications Today"
              value={stats.dosesToday}
              prefix={<MedicineBoxOutlined />}
            />
          </StatCard>
        </Col>

        <Col span={6}>
          <StatCard variant="taken">
            <Statistic
              title="Taken"
              value={stats.taken}
              prefix={<MedicineBoxOutlined />}
            />
          </StatCard>
        </Col>

        <Col span={6}>
          <StatCard variant="pending">
            <Statistic
              title="Pending"
              value={stats.pending}
                prefix={<MedicineBoxOutlined />}
            />
          </StatCard>
        </Col>

      </Row>

    </DashboardWrapper>

  );
};

export default Dashboard;