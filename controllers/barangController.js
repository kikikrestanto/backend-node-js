const moment = require("moment");
const db = require("../config/db");

// GET ALL DATA
exports.listBarang = (req, res) => {
    const sql = "SELECT * FROM master_inventaris_barang";

    db.query(sql, (err, result) => {

        if(err) return res.status(500).json(err);

        const data = result.map((item) => ({
            ...item,
            tanggal: moment(item.tanggal).format("DD-MM-YYYY"),
        }))

        res.json(data);
    })
}

//ADD DATA
exports.createBarang = (req, res) => {
    const { nama_barang, kategori, harga, tanggal} = req.body;

    const sql = `INSERT INTO master_inventaris_barang (nama_barang, kategori, harga, tanggal, created_at, updated_at) 
    VALUES (?, ?, ?, ?, NOW(), NOW())
    `;

    db.query(sql, [nama_barang, kategori, harga, tanggal], (err, result) => {
        if(err) {
            return res.status(500).json(err);
        }

        res.json({
            message: 'Data Berhasil Ditambahkan',
            data: result,
        })
    })
}

//DELETE DATA
exports.deleteBarang = (req,res) => {
    const {id} = req.params;

    const sql = "DELETE FROM master_inventaris_barang WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if(err) {
            return res.status(500).json(err);
        }

        res.json({
            message: "Data berhasil dihapus"
        })
    })
}

//GET BY ID
exports.getById = (req, res) => {
  const { id } = req.params;

  const sql = "SELECT * FROM master_inventaris_barang WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    if (result.length === 0) {
      return res.status(404).json({ message: "Data tidak ditemukan" });
    }

    const item = result[0];

    const data = {
      ...item,
      tanggal: moment(item.tanggal).format("DD-MM-YYYY"),
    };

    res.json(data);
  });
};

// UPDATE
exports.updateBarang = (req, res) => {
  const { id } = req.params;
  const { nama_barang, kategori, harga, tanggal } = req.body;

  const sql = `
  UPDATE master_inventaris_barang
  SET
    nama_barang = ?,
    kategori = ?,
    harga = ?,
    tanggal = ?,
    updated_at = NOW()
  WHERE id = ?
  `;

  db.query(sql, [nama_barang, kategori, harga, tanggal, id], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "Data berhasil diupdate",
    });
  });
};