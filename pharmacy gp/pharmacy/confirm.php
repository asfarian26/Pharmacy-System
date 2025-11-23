<?php
// Get transaction ID from URL
$txid = isset($_GET['txid']) ? $_GET['txid'] : 'N/A';
?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Order Confirmation</title>
<link rel="stylesheet" href="style.css">
</head>
<body>

<div class="payment-box" style="text-align:center;">
    <h2>✅ Payment Successful!</h2>
    <p>Thank you for your order.</p>
    <p><strong>Transaction ID:</strong> <?php echo htmlspecialchars($txid); ?></p>
    <a href="paymentMethod.html"><button style="padding:10px 20px; margin-top:15px;">Back to Home</button></a>
</div>

</body>
</html>
