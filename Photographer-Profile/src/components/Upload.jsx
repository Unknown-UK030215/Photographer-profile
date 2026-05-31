import { useState } from 'react'

function Upload() {
  const [selectedFiles, setSelectedFiles] = useState([])
  const [uploadedFiles, setUploadedFiles] = useState([])

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files)
    setSelectedFiles(files)
  }

  const handleUpload = () => {
    const newFiles = selectedFiles.map((file, index) => ({
      id: Date.now() + index,
      name: file.name,
      type: file.type.startsWith('video') ? 'video' : 'image',
      url: URL.createObjectURL(file)
    }))
    setUploadedFiles([...uploadedFiles, ...newFiles])
    setSelectedFiles([])
  }

  return (
    <section className="upload-section">
      <div className="container">
        <h2 className="section-title">Upload Photos & Videos</h2>
        <div className="upload-container">
          <div className="upload-box">
            <input
              type="file"
              id="fileInput"
              accept="image/*,video/*"
              multiple
              onChange={handleFileChange}
            />
            <label htmlFor="fileInput">
              <div className="upload-icon">📷</div>
              <p>Click or drag files here to upload</p>
              <span>Supports: JPG, PNG, MP4, MOV</span>
            </label>
          </div>
          {selectedFiles.length > 0 && (
            <div className="selected-files">
              <h3>Selected Files ({selectedFiles.length})</h3>
              <ul>
                {selectedFiles.map((file, index) => (
                  <li key={index}>{file.name}</li>
                ))}
              </ul>
              <button className="btn btn-primary" onClick={handleUpload}>Upload Now</button>
            </div>
          )}
          {uploadedFiles.length > 0 && (
            <div className="uploaded-preview">
              <h3>Uploaded Media</h3>
              <div className="preview-grid">
                {uploadedFiles.map((file) => (
                  <div key={file.id} className="preview-item">
                    {file.type === 'image' ? (
                      <img src={file.url} alt={file.name} />
                    ) : (
                      <video src={file.url} controls />
                    )}
                    <p>{file.name}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Upload
