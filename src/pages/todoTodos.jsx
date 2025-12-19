import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { adduser, chexbox, deleteimg, deleteuser, edituser, getCategories } from '../tanStacklogika/todosTodo';
import { Input, Button, Select, Modal, Card, Upload, Checkbox, Space, message } from 'antd';
import { UploadOutlined } from '@ant-design/icons';

const { Search } = Input;
const { Option } = Select;

const TodoTodos = () => {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [images, setImages] = useState([]);
  const [addModalVisible, setAddModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editDesc, setEditDesc] = useState("");
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState("all");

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
      setAddModalVisible(false);
      setName("");
      setDesc("");
      setImages([]);
      message.success("Todo added successfully!");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteuser,
    onSuccess: () => queryClient.invalidateQueries(['categories']),
  });

  const deleteImageMutation = useMutation({
    mutationFn: deleteimg,
    onSuccess: () => queryClient.invalidateQueries(['categories']),
  });

  const editMutation = useMutation({
    mutationFn: edituser,
    onSuccess: () => {
      queryClient.invalidateQueries(['categories']);
      setEditModalVisible(false);
      message.success("Todo edited successfully!");
    },
  });

  const checkboxMutation = useMutation({
    mutationFn: chexbox,
    onSuccess: () => queryClient.invalidateQueries(['categories']),
  });

  if (isLoading) return <h2>Loading...</h2>;
  if (error) return <h2>Error</h2>;

  const handleAdd = () => {
    const formData = new FormData();
    formData.append("Name", name);
    formData.append("Description", desc);
    images.forEach((file) => formData.append("Images", file));
    addMutation.mutate(formData);
  };

  const handleEdit = () => {
    editMutation.mutate({ id: editId, name: editName, description: editDesc });
  };

  const filteredData = data?.data
    ?.filter(el => el.name.toLowerCase().includes(search.toLowerCase()))
    .filter(el => {
      if (filtered === "all") return true;
      if (filtered === "true") return el.isCompleted === true;
      if (filtered === "false") return el.isCompleted === false;
      return true;
    }) || [];

  return (
    <div style={{ padding: 24 }}>
      <Space direction="vertical" style={{ width: '100%' }} size="middle">

        <Button type="primary" onClick={() => setAddModalVisible(true)}>Add Todo</Button>

        <Space style={{ width: '100%' }} size="middle">
          <Search
            placeholder="Search todos..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            allowClear
            style={{ width: 200 }}
          />
          <Select value={filtered} onChange={setFiltered} style={{ width: 150 }}>
            <Option value="all">All</Option>
            <Option value="true">Active</Option>
            <Option value="false">Inactive</Option>
          </Select>
        </Space>

        <Modal
          title="Add Todo"
          open={addModalVisible}
          onOk={handleAdd}
          onCancel={() => setAddModalVisible(false)}
          okText="Add"
        >
          <Input
            placeholder="Name"
            value={name}
            onChange={e => setName(e.target.value)}
            style={{ marginBottom: 10 }}
          />
          <Input
            placeholder="Description"
            value={desc}
            onChange={e => setDesc(e.target.value)}
            style={{ marginBottom: 10 }}
          />
          <Upload
            multiple
            beforeUpload={file => {
              setImages(prev => [...prev, file]);
              return false; 
            }}
            fileList={images}
            onRemove={file => setImages(prev => prev.filter(f => f.uid !== file.uid))}
          >
            <Button icon={<UploadOutlined />}>Select Images</Button>
          </Upload>
        </Modal>

        <Modal
          title="Edit Todo"
          open={editModalVisible}
          onOk={handleEdit}
          onCancel={() => setEditModalVisible(false)}
          okText="Save"
        >
          <Input
            placeholder="Name"
            value={editName}
            onChange={e => setEditName(e.target.value)}
            style={{ marginBottom: 10 }}
          />
          <Input
            placeholder="Description"
            value={editDesc}
            onChange={e => setEditDesc(e.target.value)}
          />
        </Modal>

        <Space direction="vertical" style={{ width: '100%' }} size="middle">
          {filteredData.map(todo => (
            <Card
              key={todo.id}
              title={todo.name}
              extra={
                <Space>
                  <Button type="primary" onClick={() => {
                    setEditId(todo.id);
                    setEditName(todo.name);
                    setEditDesc(todo.description);
                    setEditModalVisible(true);
                  }}>Edit</Button>
                  <Button danger onClick={() => deleteMutation.mutate(todo.id)}>Delete</Button>
                  <Checkbox
                    checked={todo.isCompleted}
                    onChange={() => checkboxMutation.mutate({ id: todo.id, isCompleted: !todo.isCompleted })}
                  >
                    Active
                  </Checkbox>
                  <Button onClick={() => navigate(`/infobyid/${todo.id}`)}>Info</Button>
                </Space>
              }
            >
              <p>{todo.description}</p>
              <Space>
                {todo.images?.map(img => (
                  <div key={img.id} style={{ position: 'relative' }}>
                    <img
                      src={`http://37.27.29.18:8001/images/${img.imageName}`}
                      alt="todo"
                      width={150}
                      height={150}
                      style={{ objectFit: 'cover', marginRight: 8 }}
                    />
                    <Button
                      size="small"
                      danger
                      style={{ position: 'absolute', top: 0, right: 0 }}
                      onClick={() => deleteImageMutation.mutate(img.id)}
                    >
                      X
                    </Button>
                  </div>
                ))}
              </Space>
            </Card>
          ))}
        </Space>
      </Space>
    </div>
  );
};

export default TodoTodos;
