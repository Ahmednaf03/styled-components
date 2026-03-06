import { useContext} from "react";
import { MedicationContext } from "../context/MedicationContext";

import { Card, Button, Row, Col,Empty } from "antd";

import styled from "styled-components";

const PageWrapper = styled.div`
  background: #f5f7fb;
  min-height: calc(100vh - 56px);
  padding: 30px;
`;

const ReminderCard = styled(Card)`
  border-radius: 10px;
`;

const Reminder = () => {

  const { medications, markDoseTaken } = useContext(MedicationContext);

   // handle mark as taken action
  const handleTake = (id) => {
    markDoseTaken(id);
  };

  // current date to check if dose was taken today
  const today = new Date().toISOString().split("T")[0];

 return (
  <PageWrapper>

    <h2 style={{ marginBottom: 20 }}>Reminders</h2>

    {medications.length === 0 ? (
      <Empty description="No medications added yet" />
    ) : (
      <Row gutter={[20, 20]}>

        {medications.map((med) => {
            // check if dose was taken today
          const takenToday = med.history?.some(
            (entry) => entry.date === today
          );

          return (
            <Col span={6} key={med.id}>

              <ReminderCard title={med.name}>

                <p><b>Dosage:</b> {med.dosage}</p>
                <p><b>Time:</b> {med.time}</p>

                <Button
                  type={takenToday ? "default" : "primary"}
                  onClick={() => handleTake(med.id)}
                  disabled={takenToday}
                >
                  {takenToday ? "Taken Today" : "Mark as Taken"}
                </Button>

              </ReminderCard>

            </Col>
          );
        })}

      </Row>
    )}

  </PageWrapper>
);

};

export default Reminder;