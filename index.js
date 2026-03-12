const express = require('express');
const { Pool } = require('pg');

const app = express();
const port = process.env.PORT || 3000;

// Render에 설정한 환경변수 DATABASE_URL을 사용해 DB 연결 설정
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false // Neon/Render 연결 시 SSL 설정이 필요합니다.
  }
});

app.get('/', async (req, res) => {
  try {
    // 'test' 테이블에서 'name' 컬럼의 레코드 하나를 조회합니다.
    const result = await pool.query('SELECT name FROM test LIMIT 1');

    if (result.rows.length > 0) {
      const name = result.rows[0].name;
      res.send(`<h1>HELLO ${name}</h1>`);
    } else {
      res.send('<h1>데이터가 없습니다.</h1>');
    }
  } catch (err) {
    console.error(err);
    res.status(500).send('Database Error');
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
