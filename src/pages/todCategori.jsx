import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adduser, deleteuser, edituser, getCategories } from '../tanStacklogika/todosCategori';
import { useNavigate } from 'react-router-dom';
import { Input, Button, List, Card, Space } from 'antd';

const { Search } = Input;

const TodCategori = () => {
  const [name, setName] = useState("");
  const [editName, setEditName] = useState("");
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const queryClient = useQueryClient();

  const { data, isLoading, error } = useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
  });

  const addMutation = useMutation({
    mutationFn: adduser,
    onSuccess: () => {
      queryClient.invalidateQueries(['categories']);
      setName("");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteuser,
    onSuccess: () => queryClient.invalidateQueries(['categories']),
  });

  const editMutation = useMutation({
    mutationFn: edituser,
    onSuccess: () => {
      queryClient.invalidateQueries(['categories']);
      setEditName("");
      setEditId(null);
    },
  });

  if (isLoading) return <h2>Loading...</h2>;
  if (error) return <h2>Error</h2>;

  const filteredData = data?.data?.filter((el) =>
    el.name.toLowerCase().includes(search.toLowerCase())
  ) || [];

  return (
    <div style={{ padding: 24, maxWidth: 600, margin: "auto" }}>
      <Space direction="vertical" style={{ width: '100%' }} size="middle">
        <Input.Group compact>
          <Input
            style={{ width: '70%' }}
            placeholder="Category name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Button type="primary" onClick={() => addMutation.mutate({ name })}>
            Add
          </Button>
        </Input.Group>

        <Input.Group compact>
          <Input
            style={{ width: '70%' }}
            placeholder="Edit name..."
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
          />
          <Button
            type="default"
            onClick={() => editMutation.mutate({ id: editId, name: editName })}
            disabled={!editId}
          >
            Edit
          </Button>
        </Input.Group>

        <Search
          placeholder="Search category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          allowClear
        />

        <List
          grid={{ gutter: 16, column: 1 }}
          dataSource={filteredData}
          renderItem={(item) => (
            <List.Item>
              <Card
                title={item.name}
                extra={
                  <Space>
                    <Button type="primary" onClick={() => { setEditId(item.id); setEditName(item.name); }}>
                      Edit
                    </Button>
                    <Button type="danger" onClick={() => deleteMutation.mutate(item.id)}>
                      Delete
                    </Button>
                    <Button onClick={() => navigate(`/infopage/${item.id}`)}>
                      Info
                    </Button>
                  </Space>
                }
              >
                ID: {item.id}
              </Card>
            </List.Item>
          )}
        />
      </Space>
    </div>
  );
};

export default TodCategori;
