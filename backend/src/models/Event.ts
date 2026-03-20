import { pool } from '../database';

export interface IEvent {
  id?: number;
  title: string;
  description: string;
  date: Date;
  location: string;
  createdBy: number | string;
  createdAt?: Date;
  updatedAt?: Date;
}

export class Event {
  static async find(): Promise<any[]> {
    const connection = await pool.getConnection();
    const [rows]: any = await connection.execute(`
      SELECT 
        e.*,
        u.firstName,
        u.lastName,
        u.email
      FROM events e
      LEFT JOIN users u ON e.createdBy = u.id
      ORDER BY e.date ASC
    `);
    connection.release();
    return rows.map((row: any) => ({
      ...row,
      createdBy: {
        id: row.createdBy,
        firstName: row.firstName,
        lastName: row.lastName,
        email: row.email,
      },
    }));
  }

  static async findById(id: number): Promise<any | null> {
    const connection = await pool.getConnection();
    const [rows]: any = await connection.execute(`
      SELECT 
        e.*,
        u.firstName,
        u.lastName,
        u.email
      FROM events e
      LEFT JOIN users u ON e.createdBy = u.id
      WHERE e.id = ?
    `, [id]);
    connection.release();
    if (rows.length === 0) return null;
    const row = rows[0];
    return {
      ...row,
      createdBy: {
        id: row.createdBy,
        firstName: row.firstName,
        lastName: row.lastName,
        email: row.email,
      },
    };
  }

  static async create(event: IEvent): Promise<IEvent> {
    const connection = await pool.getConnection();
    const [result]: any = await connection.execute(
      'INSERT INTO events (title, description, date, location, createdBy) VALUES (?, ?, ?, ?, ?)',
      [event.title, event.description, event.date, event.location, event.createdBy]
    );
    connection.release();
    return { ...event, id: result.insertId };
  }

  static async update(id: number, event: Partial<IEvent>): Promise<void> {
    const connection = await pool.getConnection();
    const updates = Object.keys(event)
      .map(key => `${key} = ?`)
      .join(', ');
    const values = [...Object.values(event), id];
    await connection.execute(`UPDATE events SET ${updates} WHERE id = ?`, values);
    connection.release();
  }

  static async delete(id: number): Promise<void> {
    const connection = await pool.getConnection();
    await connection.execute('DELETE FROM events WHERE id = ?', [id]);
    connection.release();
  }
}

export default Event;
