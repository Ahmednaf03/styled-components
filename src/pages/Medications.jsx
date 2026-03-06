import { useContext, useMemo } from "react";
import { MedicationContext } from "../context/MedicationContext";

import { Table, Button, Card } from "antd";

import styled from "styled-components";

const PageWrapper = styled.div`
  background: #f5f7fb;
  min-height: calc(100vh - 56px);
  padding: 30px;
`;

const TableCard = styled(Card)`
  border-radius: 10px;
`;

const Medications = () => {

  const { medications, deleteMedication } = useContext(MedicationContext);

  // handle delete medication action
  const handleDelete = (id) => {
    deleteMedication(id);
  };

    // structure of columns for medications table
  const columns =  [
    {
      title: "Medication",
      dataIndex: "name",
      key: "name"
    },
    {
      title: "Dosage",
      dataIndex: "dosage",
      key: "dosage"
    },
    {
      title: "Frequency",
      dataIndex: "frequency",
      key: "frequency"
    },
    {
      title: "Reminder Time",
      dataIndex: "time",
      key: "time"
    },
    {
      title: "Action",
      key: "action",
      render: (_,record) => (
        <Button danger onClick={() => handleDelete(record.id)}>
          {/* {record.name} */}
            Delete
        </Button>
      )
    }
  ];

  // data for table - flatten medication objects to fit columns
  const data = useMemo(() =>
    medications.map(med => ({
      key: med.id,
      ...med
    }))
  ,[medications]);

  return (

    <PageWrapper>

      <h2 style={{marginBottom:20}}>Medications</h2>

      <TableCard>

        <Table
          columns={columns}
          dataSource={data}
          pagination={false}
        />

      </TableCard>

    </PageWrapper>

  );
};

export default Medications;