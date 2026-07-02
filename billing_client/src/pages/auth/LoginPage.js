import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { setSession } from "../../Redux/Slice";
import { demoUsers } from "../../shared/mockData";
import { getDefaultRouteForUser } from "../../shared/authRouting";
import { Controller, useForm } from "react-hook-form";
import { Input } from "react-bootstrap-typeahead";

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    const user = demoUsers.find((item) => item.email === data.email);

    if (!user) {
      toast.error("Invalid credentials. Please try again.");
      return;
    }

    dispatch(setSession(user));
    toast.success(`Welcome back, ${user.name}.`);
    // Redirect based on user role
    navigate(getDefaultRouteForUser(user), { replace: true });
  };
  
  return (
    <div className="auth-card">
      <div className="auth-card__header">
        <span className="eyebrow">Secure sign in</span>
        <h2>Employee Management System</h2>
        <p>Sign in to access the employee management dashboard.</p>
      </div>

      <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>
        <Controller
          name="email"
          control={control}
          rules={{ required: "Email is required" }}
          render={({ field }) => {
            return (
              <label>
                Username
                <Input placeholder="Enter your username" {...field} />
              </label>
            );
          }}
        />
        {errors.email && <p style={{color:'red'}}>{errors.email.message}</p>}
        <Controller
          name="password"
          control={control}
          rules={{ required: "Password is required" }}
          render={({ field }) => {
            return (
              <label>
                Password
                <Input type="password" placeholder="Enter your password" {...field} />
              </label>
            );
          }}
        />
        {errors.password && <p style={{color:'red'}}>{errors.password.message}</p>}

        <button type="submit" className="button button--primary">
          Sign In
        </button>
      </form>

      <div className="demo-list">
        <p style={{ textAlign: 'center', marginBottom: '1rem', color: '#666', fontSize: '0.9rem' }}>
          Demo accounts (click to autofill):
        </p>
        {demoUsers.map((user) => (
          <button
            key={user.id}
            type="button"
            className="demo-list__item"
            onClick={() => {
              setValue("email", user.email)
              setValue("password", "demo")
            }}
          >
            <strong>{user.name}</strong>
            <span>{user.roleLabel}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default LoginPage;
