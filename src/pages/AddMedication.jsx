import { useState, useContext, useRef, useEffect } from "react";
import { MedicationContext } from "../context/MedicationContext";
import { useNavigate } from "react-router-dom";

import { Form, Input, Button, Card, TimePicker } from "antd";

import styled from "styled-components";

const PageWrapper = styled.div`
  background: #f5f7fb;
  min-height: calc(100vh - 56px);
  padding: 30px;
  display: flex;
  justify-content: center;
`;

const FormCard = styled(Card)`
  width: 500px;
  height: fit-content;
  border-radius: 10px;
  box-shadow: 0px 6px 16px rgba(0,0,0,0.08);
`;

const AddMedication = () => {

  const { addMedication } = useContext(MedicationContext);
  const navigate = useNavigate();

  const nameRef = useRef();

  // states to store values of form fields
  const [name,setName] = useState("");
  const [dosage,setDosage] = useState("");
  const [frequency,setFrequency] = useState("");
  const [time,setTime] = useState(null);

  // on mount focus name input
  useEffect(() => {
    nameRef.current.focus();
  }, []);

  const handleSubmit = () => {

    const newMedication = {
      id: Date.now(),
      name,
      dosage,
      frequency,
      time: time?.format("HH:mm"),
      history: []
    };

    addMedication(newMedication);

    navigate("/medications");

  };

  return (
    <PageWrapper>

      <FormCard title="Add Medication">

        <Form layout="vertical" onFinish={handleSubmit}>

          <Form.Item label="Medication Name" required>
            <Input
              ref={nameRef}
              value={name}
              onChange={(e)=>setName(e.target.value)}
            />
          </Form.Item>

          <Form.Item label="Dosage">
            <Input
              value={dosage}
              onChange={(e)=>setDosage(e.target.value)}
            />
          </Form.Item>

          <Form.Item label="Frequency">
            <Input
              placeholder="Example: 2/day"
              value={frequency}
              onChange={(e)=>setFrequency(e.target.value)}
            />
          </Form.Item>

          <Form.Item label="Reminder Time">
            <TimePicker
              format="HH:mm"
              onChange={(value)=>setTime(value)}
            />
          </Form.Item>

          <Button type="primary" htmlType="submit">
            Add Medication
          </Button>

        </Form>

      </FormCard>

    </PageWrapper>
  );
};

export default AddMedication;