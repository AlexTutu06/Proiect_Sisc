-- --------------------------------------------------------
-- Host:                         127.0.0.1
-- Server version:               8.4.7 - MySQL Community Server - GPL
-- Server OS:                    Win64
-- HeidiSQL Version:             10.2.0.5599
-- --------------------------------------------------------

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET NAMES utf8 */;
/*!50503 SET NAMES utf8mb4 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;

-- Dumping data for table nevastuicile_rock.feedbacks: ~3 rows (approximately)
/*!40000 ALTER TABLE `feedbacks` DISABLE KEYS */;
INSERT INTO `feedbacks` (`id`, `prenume`, `nume`, `email`, `nota`, `trupe`, `pozitiv`, `negativ`, `sugestii`, `createdAt`, `updatedAt`) VALUES
	(1, 'Alexandru', 'Tuțu', 'alexandrututu06@gmail.com', 10, '', 'Organizatori faini', 'A durat cam putin', '', '2025-11-04 16:43:36', '2025-11-04 16:43:36'),
	(2, 'Popescu', 'Vlad', 'Vlad!!pop@gmail.com', 10, 'Vița de Vie', 'Mancarea', 'Mi-a placut tot', 'Poate sa faceti ceva care sa tina tot weekend-ul', '2025-11-04 16:45:16', '2025-11-04 16:45:16'),
	(3, 'Stan', 'Florian', 'FloS@gmail.com', 9, '', 'Poza cu Mos Craciun', 'Ca nu am putut sa fac mai multe poze cu Mosu', 'Mai multe poze cu Mosu', '2025-11-04 16:46:15', '2025-11-04 16:46:15');
/*!40000 ALTER TABLE `feedbacks` ENABLE KEYS */;

/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IF(@OLD_FOREIGN_KEY_CHECKS IS NULL, 1, @OLD_FOREIGN_KEY_CHECKS) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
