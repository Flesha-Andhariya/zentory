-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3306
-- Generation Time: Jan 01, 2027 at 07:07 AM
-- Server version: 10.11.19-MariaDB
-- PHP Version: 8.5.13

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `stock_management`
--

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `id` int(11) NOT NULL,
  `product_name` varchar(150) NOT NULL,
  `category` varchar(100) DEFAULT NULL,
  `quantity` int(11) NOT NULL DEFAULT 0,
  `price` decimal(10,2) NOT NULL,
  `description` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `product_name`, `category`, `quantity`, `price`, `description`, `created_at`, `updated_at`) VALUES
(1, 'Laptop', 'Electronics', 14, 47000.00, NULL, '2026-12-08 06:08:10', '2027-01-01 03:55:41'),
(3, 'Keyboard', 'Accessories', 15, 800.00, 'Wireless Keyboard', '2026-12-11 06:30:44', '2027-01-01 03:56:17'),
(4, 'Mouse', 'Accessories', 15, 450.00, 'Wireless Optical Mouse', '2026-12-11 06:31:21', '2026-12-14 04:25:38'),
(5, 'Monitor', 'Electronics', 1, 8500.00, 'LED Monitor', '2026-12-11 06:31:34', '2027-01-01 03:51:43'),
(6, 'Printer', 'Electronics', 18, 12000.00, 'Laser Printer', '2026-12-11 06:31:51', '2026-12-31 03:41:20'),
(7, 'Headphones', 'Accessories', 30, 1500.00, 'Wireless Headphones', '2026-12-11 06:32:02', '2027-01-01 04:44:26'),
(8, 'Wireless Mouse', 'Electronics', 19, 650.00, 'Wireless computer mouse', '2026-12-12 06:27:09', '2027-01-01 04:54:29'),
(9, 'Table Lamp', 'Home & Living', 16, 850.00, 'LED table lamp', '2026-12-12 06:27:38', '2027-01-01 03:50:14'),
(10, 'Washing Machine', 'Large Appliances', 8, 18000.00, 'Fully automatic washing machine', '2026-12-12 06:31:11', '2026-12-30 05:58:02'),
(11, 'Double Door Refrigerator', 'Large Appliances', 10, 28000.00, 'Double door frost free refrigerator', '2026-12-12 06:31:20', '2027-01-01 04:08:52'),
(12, 'Split Air Conditioner', 'Large Appliances', 14, 35000.00, '1.5 ton split air conditioner', '2026-12-12 06:31:27', '2026-12-30 05:57:22'),
(13, 'Dishwasher', 'Large Appliances', 15, 32000.00, 'Automatic dishwasher for home use', '2026-12-12 06:31:34', '2027-01-01 03:51:27'),
(16, 'Wireless Earbuds', 'Accessories', 34, 750.00, NULL, '2026-12-31 04:06:26', '2027-01-01 03:50:53');

-- --------------------------------------------------------

--
-- Table structure for table `stock_history`
--

CREATE TABLE `stock_history` (
  `id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `type` enum('IN','OUT') NOT NULL,
  `quantity` int(11) NOT NULL,
  `note` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `stock_history`
--

INSERT INTO `stock_history` (`id`, `product_id`, `user_id`, `type`, `quantity`, `note`, `created_at`) VALUES
(1, 1, 2, 'IN', 5, 'New stock added', '2026-12-09 04:42:37'),
(2, 1, 2, 'OUT', 3, 'Stock sold', '2026-12-09 04:43:05'),
(3, 4, 1, 'OUT', 32, 'Stock reduced for testing', '2026-12-11 06:37:17'),
(4, 1, 1, 'IN', 5, 'New stock added', '2026-12-12 06:35:48'),
(5, 4, 2, 'IN', 12, NULL, '2026-12-14 04:25:38'),
(6, 3, 1, 'IN', 5, '5 new keyboards received', '2026-12-15 05:51:16'),
(7, 13, 1, 'OUT', 2, NULL, '2026-12-22 04:29:45'),
(8, 7, 1, 'OUT', 10, NULL, '2026-12-30 05:57:05'),
(9, 12, 1, 'IN', 8, NULL, '2026-12-30 05:57:22'),
(10, 9, 1, 'OUT', 2, NULL, '2026-12-30 05:57:34'),
(11, 11, 1, 'IN', 5, NULL, '2026-12-30 05:57:44'),
(12, 6, 1, 'IN', 15, NULL, '2026-12-30 05:57:52'),
(13, 10, 1, 'OUT', 2, NULL, '2026-12-30 05:58:02'),
(14, 6, 2, 'OUT', 5, NULL, '2026-12-31 03:41:20'),
(15, 9, 2, 'IN', 7, NULL, '2026-12-31 03:41:30'),
(16, 7, 2, 'IN', 20, NULL, '2026-12-31 03:41:38'),
(17, 11, 2, 'OUT', 2, NULL, '2026-12-31 03:41:47'),
(18, 1, 2, 'OUT', 6, NULL, '2026-12-31 03:42:04'),
(19, 5, 1, 'OUT', 12, NULL, '2026-12-31 03:56:44'),
(20, 9, 1, 'OUT', 4, NULL, '2027-01-01 03:50:14'),
(21, 13, 1, 'OUT', 2, NULL, '2027-01-01 03:50:24'),
(22, 7, 1, 'OUT', 10, NULL, '2027-01-01 03:50:43'),
(23, 16, 1, 'OUT', 4, NULL, '2027-01-01 03:50:53'),
(24, 1, 1, 'IN', 4, NULL, '2027-01-01 03:51:03'),
(25, 13, 1, 'IN', 15, NULL, '2027-01-01 03:51:27'),
(26, 5, 1, 'IN', 1, NULL, '2027-01-01 03:51:43'),
(27, 11, 1, 'OUT', 1, NULL, '2027-01-01 04:08:52'),
(28, 7, 1, 'IN', 5, NULL, '2027-01-01 04:44:26'),
(29, 8, 1, 'OUT', 1, NULL, '2027-01-01 04:54:29');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('admin','supervisor') NOT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `role`, `created_at`) VALUES
(1, 'Admin', 'admin@gmail.com', '$2b$10$h/Ej.gqs8mOX9mQpBvKQeeEcjO61hWX5z4YmjQI/xRSH4WvPnMIjm', 'admin', '2026-12-08 05:04:32'),
(2, 'Supervisor', 'supervisor@gmail.com', '$2b$10$gV8eR7/YZLEMK0JEuhvZJeips812FpHOODcvsoM.jSec6NcstZWfu', 'supervisor', '2026-12-08 05:04:32'),
(5, 'Test Supervisor', 'testsupervisor@gmail.com', '$2b$10$n/P5F7erxQYLf7Wp3ipCe..iMc0wbbTJBZmMpCg29ghX.UClPadGu', 'supervisor', '2026-12-14 06:19:52');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `stock_history`
--
ALTER TABLE `stock_history`
  ADD PRIMARY KEY (`id`),
  ADD KEY `product_id` (`product_id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT for table `stock_history`
--
ALTER TABLE `stock_history`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=30;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `stock_history`
--
ALTER TABLE `stock_history`
  ADD CONSTRAINT `stock_history_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`),
  ADD CONSTRAINT `stock_history_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
