import React, { useState } from 'react'
import studentsData from './StudentData';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Table from 'react-bootstrap/Table';

const App = () => {

 

  const [studentQuery, setStudentQuery] = useState({
    search: "",
    filter: "",
  })

  const handleChange = (identifire, e) => {
    setStudentQuery((prev) => {
      return {
        ...prev,
        [identifire]: e.target.value
      }
    })
  }

  const filterList = studentsData.filter((s) => {

    return s.name.toLowerCase().includes(studentQuery.search.toLowerCase())
    
  })

  const sortinglist = [...filterList].sort((a, b) => {
    if (studentQuery.filter === "ascending") return a.marks - b.marks;
    if (studentQuery.filter === "descending") return b.marks - a.marks;
    return 0;
  })
  return (
    <>
      <Container className='border'>
        <h2 className='text-center p-3'>student management</h2>
        <Form className='d-flex p-2'>
          <Form.Control
            type='text'
            value={studentQuery.search}
            placeholder="search by student name"
            onChange={(e) => handleChange("search", e)}
          />
          <Form.Select value={studentQuery.filter} onChange={(e) => handleChange("filter", e)}>
            <option>sort by marks</option>
            <option value="ascending">Mark Ascending</option>
            <option value="descending">Mark Descending</option>
          </Form.Select>
        </Form>

        <Table striped bordered hover>
          <thead>
            <tr >
              <th>GRID</th>
              <th>NAME</th>
              <th>COURSE</th>
              <th>SUBJECT</th>
              <th>MARKS</th>
            </tr>
          </thead>
          <tbody>
            {sortinglist.map((s) => (
              <tr key={s.grid}>
                <td>{s.grid}</td>
                <td>{s.name}</td>
                <td>{s.course}</td>
                <td>{s.subject}</td>
                <td>{s.marks}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Container>
    </>
  )
}

export default App
