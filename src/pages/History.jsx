import { useContext, useMemo } from "react";
import { MedicationContext } from "../context/MedicationContext";

import { Table, Card, Empty } from "antd";

import styled from "styled-components";

const PageWrapper = styled.div`
  background: #f5f7fb;
  min-height: calc(100vh - 56px);
  padding: 30px;
`;

const TableCard = styled(Card)`
  border-radius: 10px;
`;

const History = () => {

  const { medications } = useContext(MedicationContext);

  // actual data for history table
  const historyData = useMemo(() => {

      const records = [];
      
      //array of objects flattened from all medication histories
    medications.forEach(med => {
      med.history?.forEach((entry,index) => {
        records.push({
          key: med.id + "-" + index,
          name: med.name,
          date: entry.date,
          status: entry.status,
          time: entry.time
        });
      });
    });

    return records;

  }, [medications]);

  // structure of columns for history table
  const columns = [
    {
      title: "Medication",
      dataIndex: "name",
      key: "name"
    },
    {
      title: "Date",
      dataIndex: "date",
      key: "date"
    },
    {
      title: "Time",
      dataIndex: "time",
      key: "time"
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status"
    }
  ];

  return (

    <PageWrapper>

      <h2 style={{marginBottom:20}}>History</h2>

      {historyData.length === 0 ? (

        <Empty description="No medication history yet" />

      ) : (

        <TableCard>

          <Table
            columns={columns}
            dataSource={historyData}
            pagination={false}
          />

        </TableCard>

      )}

    </PageWrapper>

  );
};

export default History;