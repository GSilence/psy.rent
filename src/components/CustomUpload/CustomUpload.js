import React, { useEffect, useState } from 'react';
import {
  Upload, Col, Row, Form,
} from 'antd';
import PropTypes from 'prop-types';
import {
  InboxOutlined, DownloadOutlined, DeleteOutlined,
} from '@ant-design/icons';
import Spinner from '../Spinner/Spinner';
import { uploadFile } from '../../utils/http';


const { Dragger } = Upload;
function CustomUpload({
  isLoading, files, fieldName, formRef, isSingleFile,
}) {
  const [innerFiles, setInnerFiles] = useState([]);
  const [innerLoading, setInnerLoading] = useState(false);

  useEffect(() => {
    setInnerFiles(files);
    formRef.current.setFieldValue(fieldName, files);
  }, []);


  const onAddFile = (info) => {
    if (info.file.status === 'uploading' && !info.event) {
      const form = new FormData();
      const headers = {
        'Content-Type': 'multipart/form-data',
      };
      setInnerLoading(true);
      form.append('file', info.file.originFileObj);
      uploadFile(form, headers)
        .then((file) => {
          const updatedArray = [...innerFiles, { ...file, originalFile: info.file }];
          setInnerFiles(updatedArray);
          setInnerLoading(false);
          formRef.current.setFieldValue(fieldName, updatedArray);
        });
    }
  };
  const onDeleteFile = (file) => {
    const updatedArray = innerFiles.filter((f) => f.id !== file.id);
    setInnerFiles(updatedArray);
    formRef.current.setFieldValue(fieldName, updatedArray);
  };

  return (
    <>
      <Form.Item name={fieldName} hidden />
      {((isSingleFile && innerFiles.length === 0) || !isSingleFile) && (
      <Dragger
        showUploadList={false}
        onChange={(file) => onAddFile(file)}
        disabled={isLoading || innerLoading}
        multiple
        action={null}
      >
        <p className="ant-upload-drag-icon">
          <InboxOutlined />
          {innerLoading && <Spinner style={{ width: '40vw', height: '30vh' }} />}
        </p>
        <p className="ant-upload-text">Выберите или перенесите файл, чтобы загрузить (не более 15мб). Для прикрепления нескольких файлов осуществляйте их загрузку по очереди, а не одновременно</p>
      </Dragger>
      )}
      {innerFiles.map((f) => (
        <Row key={f.id} style={{ margin: '5px 0px' }} gutter={12}>
          <Col><DownloadOutlined style={{ cursor: 'pointer' }} onClick={() => window.open(f.urlLink)} /></Col>
          {!isLoading && !innerLoading && <Col><DeleteOutlined style={{ cursor: 'pointer' }} onClick={() => onDeleteFile(f)} /></Col>}
          <Col>{f.originalFileName}</Col>
        </Row>
      ))}
    </>

  );
}

CustomUpload.propTypes = {
  isLoading: PropTypes.bool.isRequired,
  files: PropTypes.arrayOf(PropTypes.shape()).isRequired,
  fieldName: PropTypes.string.isRequired,
  formRef: PropTypes.shape().isRequired,
  isSingleFile: PropTypes.bool,
};

CustomUpload.defaultProps = {
  isSingleFile: false,
};

export default CustomUpload;
