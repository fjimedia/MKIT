
document.addEventListener('DOMContentLoaded', function() {
    const burger = document.querySelector('.burger');
    const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
    const mobileMenuContent = document.querySelector('.mobile-menu-content');
    const mobileClose = document.querySelector('.mobile-close');
    

    burger.addEventListener('click', function() {
        mobileMenuOverlay.style.display = 'block';
        mobileMenuContent.style.display = 'block';
        setTimeout(() => {
            mobileMenuContent.classList.add('active');
        }, 50);
        document.body.style.overflow = 'hidden';
    });

    function closeMobileMenu() {
        mobileMenuContent.classList.remove('active');
        setTimeout(() => {
            mobileMenuOverlay.style.display = 'none';
            mobileMenuContent.style.display = 'none';
        }, 300);
        document.body.style.overflow = '';
    }
    
    mobileClose.addEventListener('click', closeMobileMenu);
    mobileMenuOverlay.addEventListener('click', closeMobileMenu);

    const mobileNavItems = document.querySelectorAll('.mobile-nav-item');
    mobileNavItems.forEach(item => {
        item.addEventListener('click', function() {
            closeMobileMenu();
        });
    });

    const advantageHeaders = document.querySelectorAll('.advantage-header');
    advantageHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const item = this.parentElement;
            item.classList.toggle('expanded');
        });
    });
});
const bankAccount = {
    balance: 0,
    deposit(amount) {
    if (amount == 0 || amount<0 )
    {
console.log("Число должно быть положительным или больше 0");
    }
else
this.balance+=amount
console.log(`Счет успешно пополнен на ${amount}. Ваш баланс: ${this.balance}`);
    },
    withdraw(amount){
        if (amount == 0 || amount<0 )
        {
    console.log("Число должно быть положительным или больше 0");
        }
       else if(this.balance<amount)
        {
        console.log("На счету недостаточно средств");
        }
        else
        {
            this.balance-=amount
            console.log(`Вы вывел ${amount}, Ваш баланс: ${this.balance}`);
        }
    },
    getBalance()
    {
return this.balance
    }

}
bankAccount.deposit(10000)
bankAccount.withdraw(5000)