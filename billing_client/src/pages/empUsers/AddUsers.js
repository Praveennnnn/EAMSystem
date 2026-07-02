import React from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { HiOutlineUser, HiOutlineEnvelope, HiOutlineKey, HiOutlineUserCircle } from 'react-icons/hi2';
import PageFrame from '../PageFrame';
import './AddUsers.css';

function AddUsers() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log('New User Data:', data);
    toast.success(`User "${data.fullName}" added successfully!`, {
      position: 'top-right',
      autoClose: 3000,
    });
    reset();
  };

  return (
    <PageFrame
      eyebrow="User Management"
      title="Add New Employee"
      description="Fill in the details below to create a new employee account"
    >
      <div className="add-user-container">
        <div className="form-card">
          <div className="form-header">
            <div className="form-icon">
              <HiOutlineUserCircle size={48} />
            </div>
            <h3>Employee Information</h3>
            <p>All fields marked with * are required</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="user-form">
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">
                  <HiOutlineUser size={18} />
                  <span>Full Name <span className="required">*</span></span>
                </label>
                <input
                  type="text"
                  {...register('fullName', { required: 'Full name is required' })}
                  placeholder="John Doe"
                  className={`form-input ${errors.fullName ? 'input-error' : ''}`}
                />
                {errors.fullName && (
                  <span className="error-message">{errors.fullName.message}</span>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">
                  <HiOutlineEnvelope size={18} />
                  <span>Email Address <span className="required">*</span></span>
                </label>
                <input
                  type="email"
                  {...register('email', { 
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Please enter a valid email address'
                    }
                  })}
                  placeholder="john.doe@company.com"
                  className={`form-input ${errors.email ? 'input-error' : ''}`}
                />
                {errors.email && (
                  <span className="error-message">{errors.email.message}</span>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">
                  <HiOutlineUser size={18} />
                  <span>Username <span className="required">*</span></span>
                </label>
                <input
                  type="text"
                  {...register('username', { 
                    required: 'Username is required',
                    minLength: {
                      value: 3,
                      message: 'Username must be at least 3 characters'
                    },
                    pattern: {
                      value: /^[a-zA-Z0-9_]+$/,
                      message: 'Username can only contain letters, numbers, and underscores'
                    }
                  })}
                  placeholder="johndoe"
                  className={`form-input ${errors.username ? 'input-error' : ''}`}
                />
                {errors.username && (
                  <span className="error-message">{errors.username.message}</span>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">
                  <HiOutlineKey size={18} />
                  <span>Password <span className="required">*</span></span>
                </label>
                <input
                  type="password"
                  {...register('password', { 
                    required: 'Password is required',
                    minLength: {
                      value: 6,
                      message: 'Password must be at least 6 characters'
                    }
                  })}
                  placeholder="••••••••"
                  className={`form-input ${errors.password ? 'input-error' : ''}`}
                />
                {errors.password && (
                  <span className="error-message">{errors.password.message}</span>
                )}
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                <HiOutlineUserCircle size={20} />
                Add Employee
              </button>
              <button type="button" onClick={() => reset()} className="btn btn-secondary">
                Clear Form
              </button>
            </div>
          </form>
        </div>

        <div className="info-card">
          <h4>Quick Tips</h4>
          <ul className="tips-list">
            <li>
              <span className="tip-icon">✓</span>
              Ensure all required fields are filled correctly
            </li>
            <li>
              <span className="tip-icon">✓</span>
              Use a valid email format for communication
            </li>
            <li>
              <span className="tip-icon">✓</span>
              Username should be unique and easy to remember
            </li>
            <li>
              <span className="tip-icon">✓</span>
              Create a strong password with at least 6 characters
            </li>
          </ul>
        </div>
      </div>
    </PageFrame>
  );
}

export default AddUsers;