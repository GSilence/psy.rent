/* eslint-disable jsx-a11y/click-events-have-key-events */
import React, { useState } from 'react';
import { Modal } from 'antd';
import PropTypes from 'prop-types';
import './CustomPopconfirm.css';
import CustomButton from '../CustomButton/CustomButton';


function CustomPopconfirm({
  onOk, onCancel, title, description, isDanger, isLoading, children, okText,
}) {
  const [isOpen, setIsOpen] = useState(false);

  const onClose = () => {
    setIsOpen(false);
    onCancel();
  };

  const onSave = () => {
    setIsOpen(false);
    onOk();
  };

  return (
    <>
      <div onClick={() => setIsOpen(true)}>{children}</div>
      <Modal
        title=""
        footer={null}
        open={isOpen}
        onCancel={onClose}
        width="30vw"
      >
        <div className="customPopconfirm-wrapper">
          <div className="customPopconfirm-title">{title}</div>
          <div className="customPopconfirm-subTitle">{description}</div>
          <div className="customPopconfirm-row-buttons">
            <CustomButton text={okText} type={isDanger ? 'danger' : 'primary'} onClick={onSave} disabled={isLoading} style={{ marginRight: '20px' }} />
            <CustomButton text="Отмена" type="default" onClick={onClose} disabled={isLoading} />
          </div>
        </div>
      </Modal>
    </>
  );
}

CustomPopconfirm.propTypes = {
  onOk: PropTypes.func,
  onCancel: PropTypes.func,
  title: PropTypes.string,
  description: PropTypes.string,
  isDanger: PropTypes.bool,
  isLoading: PropTypes.bool,
  children: PropTypes.shape().isRequired,
  okText: PropTypes.string,
};

CustomPopconfirm.defaultProps = {
  title: 'Вы уверены?',
  description: 'Пожалуйста, подтвердите действие на сайте',
  isDanger: false,
  isLoading: false,
  onOk: () => {},
  onCancel: () => {},
  okText: 'Да',
};

export default CustomPopconfirm;
